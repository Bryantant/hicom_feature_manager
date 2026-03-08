from hicom_feature_manager.workspace_sync.utils import sync_workspace_blocks


MAINTENANCE_BLOCKS = [
	{
		"after": {
			"label": "Maintenance",
			"type": "Card Break",
			"link_type": "",
			"link_to": "",
		},
		"before": {
			"label": "Service Level Agreement",
			"type": "Card Break",
			"link_type": "",
			"link_to": "",
		},
		"rules": [
			{
				"fieldname": "enable_maintenance_schedule",
				"target": {
					"label": "Maintenance Schedule",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Maintenance Schedule",
				},
			},
			{
				"fieldname": "enable_maintenance_visit",
				"target": {
					"label": "Maintenance Visit",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Maintenance Visit",
				},
			},
		],
	},
]


def after_save(doc, method=None):
	sync_workspace_blocks("Support", MAINTENANCE_BLOCKS, doc)
