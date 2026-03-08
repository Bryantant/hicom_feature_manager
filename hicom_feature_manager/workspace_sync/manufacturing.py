from hicom_feature_manager.workspace_sync.utils import sync_workspace_blocks


MANUFACTURING_BLOCKS = [
	{
		"after": {
			"label": "Production",
			"type": "Card Break",
			"link_type": "",
			"link_to": "",
		},
		"before": {
			"label": "Stock Entry",
			"type": "Link",
			"link_type": "DocType",
			"link_to": "Stock Entry",
		},
		"rules": [
			{
				"fieldname": "enable_work_order",
				"target": {
					"label": "Work Order",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Work Order",
				},
			},
			{
				"fieldname": "enable_production_plan",
				"target": {
					"label": "Production Plan",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Production Plan",
				},
			},
		],
	},
	{
		"after": {
			"label": "Stock Entry",
			"type": "Link",
			"link_type": "DocType",
			"link_to": "Stock Entry",
		},
		"before": {
			"label": "Downtime Entry",
			"type": "Link",
			"link_type": "DocType",
			"link_to": "Downtime Entry",
		},
		"rules": [
			{
				"fieldname": "enable_job_card",
				"target": {
					"label": "Job Card",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Job Card",
				},
			},
			{
				"fieldname": "enable_subcontracting_order",
				"target": {
					"label": "Subcontracting Order",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Subcontracting Order",
				},
			},
		],
	},
	{
		"after": {
			"label": "Item",
			"type": "Link",
			"link_type": "DocType",
			"link_to": "Item",
		},
		"before": {
			"label": "Workstation Type",
			"type": "Link",
			"link_type": "DocType",
			"link_to": "Workstation Type",
		},
		"rules": [
			{
				"fieldname": "enable_bom",
				"target": {
					"label": "Bill of Materials",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "BOM",
				},
			},
		],
	},
]


def after_save(doc, method=None):
	sync_workspace_blocks("Manufacturing", MANUFACTURING_BLOCKS, doc)

