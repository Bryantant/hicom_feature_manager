from hicom_feature_manager.workspace_sync.utils import sync_workspace_blocks


ACCOUNTS_BLOCKS = [
	{
		"after": {
			"label": "Payments",
			"type": "Card Break",
			"link_type": "",
			"link_to": "",
		},
		"before": {
			"label": "Journal Entry Template",
			"type": "Link",
			"link_type": "DocType",
			"link_to": "Journal Entry Template",
		},
		"rules": [
			{
				"fieldname": "enable_payment_entry",
				"target": {
					"label": "Payment Entry",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Payment Entry",
				},
			},
			{
				"fieldname": "enable_payment_request",
				"target": {
					"label": "Payment Request",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Payment Request",
				},
			},
			{
				"fieldname": "enable_journal_entry",
				"target": {
					"label": "Journal Entry",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Journal Entry",
				},
			},
			{
				"fieldname": "enable_dunning",
				"target": {
					"label": "Dunning",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Dunning",
				},
			},
		],
	}
]


def after_save(doc, method=None):
	sync_workspace_blocks("Accounting", ACCOUNTS_BLOCKS, doc)

