from hicom_feature_manager.workspace_sync.utils import sync_workspace_blocks


SUPPORT_BLOCKS = [
	{
		"after": {
			"label": "Support",
			"type": "Card Break",
			"link_type": "",
			"link_to": "",
		},
		"before": {
			"label": "Settings",
			"type": "Card Break",
			"link_type": "",
			"link_to": "",
		},
		"rules": [
			{
				"fieldname": "enable_issue",
				"target": {
					"label": "Issue",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Issue",
				},
			},
			{
				"fieldname": "enable_service_level_agreement",
				"target": {
					"label": "Service Level Agreement",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Service Level Agreement",
				},
			},
			{
				"fieldname": "enable_warranty_claim",
				"target": {
					"label": "Warranty Claim",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Warranty Claim",
				},
			},
		],
	},
]


def after_save(doc, method=None):
	sync_workspace_blocks("Support", SUPPORT_BLOCKS, doc)
