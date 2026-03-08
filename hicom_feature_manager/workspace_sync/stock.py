from hicom_feature_manager.workspace_sync.utils import sync_workspace_blocks


STOCK_BLOCKS = [
	{
		"after": {
			"label": "Material Request",
			"type": "Link",
			"link_type": "DocType",
			"link_to": "Material Request",
		},
		"before": {
			"label": "Delivery Note",
			"type": "Link",
			"link_type": "DocType",
			"link_to": "Delivery Note",
		},
		"rules": [
			{
				"fieldname": "enable_stock_entry",
				"target": {
					"label": "Stock Entry",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Stock Entry",
				},
			},
		],
	},
	{
		"after": {
			"label": "Purchase Receipt",
			"type": "Link",
			"link_type": "DocType",
			"link_to": "Purchase Receipt",
		},
		"before": {
			"label": "Settings",
			"type": "Card Break",
			"link_type": "",
			"link_to": "",
		},
		"rules": [
			{
				"fieldname": "enable_pick_list",
				"target": {
					"label": "Pick List",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Pick List",
				},
			},
			{
				"fieldname": "enable_packing_slip",
				"target": {
					"label": "Packing Slip",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Packing Slip",
				},
			},
			{
				"fieldname": "enable_quality_inspection",
				"target": {
					"label": "Quality Inspection",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Quality Inspection",
				},
			},
			{
				"fieldname": "enable_delivery_trip",
				"target": {
					"label": "Delivery Trip",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Delivery Trip",
				},
			},
			{
				"fieldname": "enable_shipment",
				"target": {
					"label": "Shipment",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Shipment",
				},
			},
		],
	},
	{
		"after": {
			"label": "Serial No Status",
			"type": "Link",
			"link_type": "Report",
			"link_to": "Serial No Status",
		},
		"before": {
			"label": "Serial No Warranty Expiry",
			"type": "Link",
			"link_type": "Report",
			"link_to": "Serial No Warranty Expiry",
		},
		"rules": [
			{
				"fieldname": "enable_landed_cost_voucher",
				"target": {
					"label": "Landed Cost Voucher",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Landed Cost Voucher",
				},
			},
		],
	},
]


def after_save(doc, method=None):
	sync_workspace_blocks("Stock", STOCK_BLOCKS, doc)

