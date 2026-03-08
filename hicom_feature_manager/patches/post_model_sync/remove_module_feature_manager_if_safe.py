from __future__ import annotations

from pathlib import Path
import re

import frappe
from frappe import _


LEGACY_DOCTYPE = "Module Feature Manager"
LEGACY_FIELDS = [
	"enable_crm",
	"enable_accounts",
	"enable_projects",
	"enable_buying",
	"enable_stock",
	"enable_manufacturing",
	"enable_maintenance",
]


def _repo_root() -> Path:
	return Path(frappe.get_app_path("hicom_feature_manager")).resolve().parents[2]


def _scan_file_references() -> list[str]:
	app_root = Path(frappe.get_app_path("hicom_feature_manager")).resolve()
	search_roots = [app_root / "public" / "js"]
	patterns = {
		LEGACY_DOCTYPE: re.compile(r"\bModule Feature Manager\b"),
		**{
			field: re.compile(rf"(?<![A-Za-z0-9_]){re.escape(field)}(?![A-Za-z0-9_])")
			for field in LEGACY_FIELDS
		},
	}
	hits: list[str] = []

	for search_root in search_roots:
		if not search_root.exists():
			continue

		for path in search_root.rglob("*"):
			if not path.is_file():
				continue
			if path.suffix not in {".py", ".js", ".json", ".md", ".txt"}:
				continue

			try:
				content = path.read_text()
			except UnicodeDecodeError:
				continue

			matched_needles = [needle for needle, pattern in patterns.items() if pattern.search(content)]
			if matched_needles:
				hits.append(f"{path}: {', '.join(matched_needles)}")

	return sorted(set(hits))


def _scan_active_db_scripts() -> dict[str, list[str]]:
	client_hits = []
	for row in frappe.get_all("Client Script", filters={"enabled": 1}, fields=["name", "dt", "script"]):
		content = row.get("script") or ""
		if LEGACY_DOCTYPE in content or any(field in content for field in LEGACY_FIELDS):
			client_hits.append(f"{row.name} (dt={row.dt})")

	server_hits = []
	for row in frappe.get_all(
		"Server Script",
		filters={"disabled": 0},
		fields=["name", "reference_doctype", "script_type", "script"],
	):
		content = row.get("script") or ""
		ref_doctype = row.get("reference_doctype") or ""
		if (
			LEGACY_DOCTYPE in content
			or LEGACY_DOCTYPE == ref_doctype
			or any(field in content for field in LEGACY_FIELDS)
		):
			server_hits.append(
				f"{row.name} (reference_doctype={ref_doctype or '-'}, script_type={row.script_type})"
			)

	return {"client_scripts": client_hits, "server_scripts": server_hits}


def audit_removal_safety() -> dict:
	report = {
		"safe": True,
		"doctype_exists": bool(frappe.db.exists("DocType", LEGACY_DOCTYPE)),
		"helper_owner_fields": [],
		"app_references": [],
		"active_db_client_scripts": [],
		"active_db_server_scripts": [],
		"legacy_singleton_values": {},
	}

	if not report["doctype_exists"]:
		return report

	try:
		doc = frappe.get_single(LEGACY_DOCTYPE)
		report["legacy_singleton_values"] = {
			field: int(doc.get(field) or 0) for field in LEGACY_FIELDS if field in doc.as_dict()
		}
	except Exception as exc:
		report["legacy_singleton_values"] = {"__load_error__": str(exc)}

	helper_path = Path(frappe.get_app_path("hicom_feature_manager", "public", "js", "hfm_toggle_helper.js"))
	if helper_path.exists():
		content = helper_path.read_text()
		report["helper_owner_fields"] = [
			field for field in LEGACY_FIELDS if f'{field}: "Module Feature Manager"' in content
		]

	report["app_references"] = _scan_file_references()
	db_hits = _scan_active_db_scripts()
	report["active_db_client_scripts"] = db_hits["client_scripts"]
	report["active_db_server_scripts"] = db_hits["server_scripts"]

	if (
		report["helper_owner_fields"]
		or report["app_references"]
		or report["active_db_client_scripts"]
		or report["active_db_server_scripts"]
	):
		report["safe"] = False

	return report


def execute():
	report = audit_removal_safety()

	if not report["doctype_exists"]:
		return

	if not report["safe"]:
		lines = [
			"Module Feature Manager removal blocked.",
			f"Helper mappings still pointing to legacy owner: {report['helper_owner_fields'] or 'none'}",
			f"Active Client Script dependencies: {report['active_db_client_scripts'] or 'none'}",
			f"Active Server Script dependencies: {report['active_db_server_scripts'] or 'none'}",
			"App/runtime references:",
		]
		lines.extend([f"- {item}" for item in report["app_references"]] or ["- none"])
		lines.append(f"Legacy singleton values: {report['legacy_singleton_values']}")
		frappe.throw(_("\n".join(lines)))

	frappe.delete_doc("DocType", LEGACY_DOCTYPE, ignore_missing=True, force=True)
