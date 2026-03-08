from hicom_feature_manager.workspace_sync.utils import sync_workspace_blocks
import frappe


ASSETS_BLOCKS = [
	{
		"after": {
			"label": "Assets",
			"type": "Card Break",
			"link_type": "",
			"link_to": "",
		},
		"before": {
			"label": "Location",
			"type": "Link",
			"link_type": "DocType",
			"link_to": "Location",
		},
		"rules": [
			{
				"fieldname": "enable_asset",
				"target": {
					"label": "Asset",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Asset",
				},
			},
		],
	},
	{
		"after": {
			"label": "Location",
			"type": "Link",
			"link_type": "DocType",
			"link_to": "Location",
		},
		"before": {
			"label": "Maintenance",
			"type": "Card Break",
			"link_type": "",
			"link_to": "",
		},
		"rules": [
			{
				"fieldname": "enable_asset_category",
				"target": {
					"label": "Asset Category",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Asset Category",
				},
			},
			{
				"fieldname": "enable_asset_movement",
				"target": {
					"label": "Asset Movement",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Asset Movement",
				},
			},
		],
	},
	{
		"after": {
			"label": "Asset Maintenance Team",
			"type": "Link",
			"link_type": "DocType",
			"link_to": "Asset Maintenance Team",
		},
		"before": {
			"label": "Asset Maintenance Log",
			"type": "Link",
			"link_type": "DocType",
			"link_to": "Asset Maintenance Log",
		},
		"rules": [
			{
				"fieldname": "enable_asset_maintenance",
				"target": {
					"label": "Asset Maintenance",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Asset Maintenance",
				},
			},
		],
	},
	{
		"after": {
			"label": "Asset Maintenance Log",
			"type": "Link",
			"link_type": "DocType",
			"link_to": "Asset Maintenance Log",
		},
		"before": {
			"label": "Reports",
			"type": "Card Break",
			"link_type": "",
			"link_to": "",
		},
		"rules": [
			{
				"fieldname": "enable_asset_value_adjustment",
				"target": {
					"label": "Asset Value Adjustment",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Asset Value Adjustment",
				},
			},
			{
				"fieldname": "enable_asset_repair",
				"target": {
					"label": "Asset Repair",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Asset Repair",
				},
			},
			{
				"fieldname": "enable_asset_capitalization",
				"target": {
					"label": "Asset Capitalization",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Asset Capitalization",
				},
			},
		],
	},
]


def after_save(doc, method=None):
	accounts_doc = frappe.get_single("Accounts Feature Manager")
	feature_values = frappe._dict(doc.as_dict())
	feature_values.update(accounts_doc.as_dict())
	sync_workspace_blocks("Assets", ASSETS_BLOCKS, feature_values)
