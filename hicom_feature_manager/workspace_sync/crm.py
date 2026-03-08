from hicom_feature_manager.workspace_sync.utils import sync_workspace_blocks


CRM_BLOCKS = [
	{
		"after": {
			"label": "Contact",
			"type": "Link",
			"link_type": "DocType",
			"link_to": "Contact",
		},
		"before": {
			"label": "Sales Person",
			"type": "Link",
			"link_type": "DocType",
			"link_to": "Sales Person",
		},
		"rules": [
			{
				"fieldname": "enable_prospect",
				"target": {
					"label": "Prospect",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Prospect",
				},
			},
		],
	},
	{
		"after": {
			"label": "Sales Pipeline",
			"type": "Card Break",
			"link_type": "",
			"link_to": "",
		},
		"before": {
			"label": "Customer",
			"type": "Link",
			"link_type": "DocType",
			"link_to": "Customer",
		},
		"rules": [
			{
				"fieldname": "enable_lead",
				"target": {
					"label": "Lead",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Lead",
				},
			},
			{
				"fieldname": "enable_opportunity",
				"target": {
					"label": "Opportunity",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Opportunity",
				},
			},
		],
	},
]


def after_save(doc, method=None):
	sync_workspace_blocks("CRM", CRM_BLOCKS, doc)
