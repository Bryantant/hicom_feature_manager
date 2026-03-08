import frappe


def _matches(row, target):
	return (
		str(row.get("label") or "").strip() == target["label"]
		and str(row.get("type") or "").strip() == target["type"]
		and str(row.get("link_type") or "").strip() == target.get("link_type", "")
		and str(row.get("link_to") or "").strip() == target.get("link_to", "")
	)


def sync_workspace_blocks(workspace_name, blocks, feature_doc):
	workspace = frappe.get_doc("Workspace", workspace_name)
	workspace_changed = False

	for block in blocks:
		for rule in block["rules"]:
			target = rule["target"]
			for index in range(len(workspace.links) - 1, -1, -1):
				row = workspace.links[index]
				if _matches(row, target):
					workspace.links.pop(index)
					workspace_changed = True

	for block in blocks:
		insert_at = None
		before = block.get("before")
		after = block.get("after")

		if before:
			for index, row in enumerate(workspace.links):
				if _matches(row, before):
					insert_at = index
					break

		if insert_at is None and after:
			for index in range(len(workspace.links) - 1, -1, -1):
				row = workspace.links[index]
				if _matches(row, after):
					insert_at = index + 1
					break

		if insert_at is None:
			insert_at = len(workspace.links)

		for rule in block["rules"]:
			if not int(feature_doc.get(rule["fieldname"]) or 0):
				continue

			workspace.append(
				"links",
				{
					"type": rule["target"]["type"],
					"label": rule["target"]["label"],
					"link_type": rule["target"].get("link_type"),
					"link_to": rule["target"].get("link_to"),
				},
			)
			new_row = workspace.links.pop()
			workspace.links.insert(insert_at, new_row)
			insert_at += 1
			workspace_changed = True

	if workspace_changed:
		for index, row in enumerate(workspace.links, start=1):
			row.idx = index
		workspace.save(ignore_permissions=True)

	return workspace_changed

