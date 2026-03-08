from hicom_feature_manager.workspace_sync.utils import sync_workspace_blocks


SELLING_BLOCKS = [
	{
		"after": {
			"label": "Customer",
			"type": "Link",
			"link_type": "DocType",
			"link_to": "Customer",
		},
		"before": {
			"label": "Sales Invoice",
			"type": "Link",
			"link_type": "DocType",
			"link_to": "Sales Invoice",
		},
		"rules": [
			{
				"fieldname": "enable_quotation",
				"target": {
					"label": "Quotation",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Quotation",
				},
			},
			{
				"fieldname": "enable_sales_order",
				"target": {
					"label": "Sales Order",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Sales Order",
				},
			},
			{
				"fieldname": "enable_delivery_note",
				"target": {
					"label": "Delivery Note",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Delivery Note",
				},
			},
		],
	}
]


def after_save(doc, method=None):
	sync_workspace_blocks("Selling", SELLING_BLOCKS, doc)

