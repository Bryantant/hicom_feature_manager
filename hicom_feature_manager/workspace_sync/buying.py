from hicom_feature_manager.workspace_sync.utils import sync_workspace_blocks


BUYING_BLOCKS = [
	{
		"after": {
			"label": "Buying",
			"type": "Card Break",
			"link_type": "",
			"link_to": "",
		},
		"before": {
			"label": "Items & Pricing",
			"type": "Card Break",
			"link_type": "",
			"link_to": "",
		},
		"rules": [
			{
				"fieldname": "enable_material_request",
				"target": {
					"label": "Material Request",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Material Request",
				},
			},
			{
				"fieldname": "enable_purchase_order",
				"target": {
					"label": "Purchase Order",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Purchase Order",
				},
			},
			{
				"fieldname": "enable_purchase_invoice",
				"target": {
					"label": "Purchase Invoice",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Purchase Invoice",
				},
			},
			{
				"fieldname": "enable_request_for_quotation",
				"target": {
					"label": "Request for Quotation",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Request for Quotation",
				},
			},
			{
				"fieldname": "enable_supplier_quotation",
				"target": {
					"label": "Supplier Quotation",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Supplier Quotation",
				},
			},
		],
	}
]


def after_save(doc, method=None):
	sync_workspace_blocks("Buying", BUYING_BLOCKS, doc)

