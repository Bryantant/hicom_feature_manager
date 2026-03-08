frappe.ui.form.on("Asset", {
	refresh(frm) {
		const helper = window.hfm_toggle_helper;
		if (!helper) return;

		const submittedAsset = (currentFrm) => currentFrm.doc.docstatus === 1;

		const rules = [
			{
				fieldname: "enable_asset_movement",
				option_label: "Transfer Asset",
				group_label: "Manage",
				condition: (currentFrm) =>
					submittedAsset(currentFrm) &&
					["Submitted", "Partially Depreciated", "Fully Depreciated"].includes(
						currentFrm.doc.status
					),
			},
			{
				fieldname: "enable_sales_invoice",
				option_label: "Sell Asset",
				group_label: "Manage",
				condition: (currentFrm) =>
					submittedAsset(currentFrm) &&
					["Submitted", "Partially Depreciated", "Fully Depreciated"].includes(
						currentFrm.doc.status
					),
			},
			{
				fieldname: "enable_asset_maintenance",
				option_label: "Maintain Asset",
				group_label: "Manage",
				condition: (currentFrm) =>
					submittedAsset(currentFrm) &&
					currentFrm.doc.maintenance_required &&
					!currentFrm.doc.maintenance_schedule,
			},
			{
				fieldname: "enable_asset_repair",
				option_label: "Repair Asset",
				group_label: "Manage",
				timing: "submitted",
			},
			{
				fieldname: "enable_asset_value_adjustment",
				option_label: "Adjust Asset Value",
				group_label: "Manage",
				condition: (currentFrm) =>
					submittedAsset(currentFrm) && currentFrm.doc.status !== "Fully Depreciated",
			},
			{
				fieldname: "enable_journal_entry",
				option_label: "Create Depreciation Entry",
				group_label: "Manage",
				condition: (currentFrm) => submittedAsset(currentFrm) && !currentFrm.doc.calculate_depreciation,
			},
			{
				fieldname: "enable_asset_capitalization",
				option_label: "Capitalize Asset",
				condition: (currentFrm) =>
					currentFrm.doc.docstatus === 0 &&
					currentFrm.doc.is_composite_asset,
			},
		];

		helper.run(frm, rules);
	},
});

