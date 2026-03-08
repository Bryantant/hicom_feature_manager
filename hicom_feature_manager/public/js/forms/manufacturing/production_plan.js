frappe.ui.form.on("Production Plan", {
	refresh(frm) {
		const helper = window.hfm_toggle_helper;
		if (!helper) return;

		const rules = [
			{
				fieldname: "enable_work_order",
				option_label: "Work Order / Subcontract PO",
				group_label: "Create",
				timing: "submitted",
				condition: (currentFrm) => currentFrm.doc.status !== "Closed",
			},
			{
				fieldname: "enable_subcontracting_order",
				option_label: "Work Order / Subcontract PO",
				group_label: "Create",
				timing: "submitted",
				condition: (currentFrm) => currentFrm.doc.status !== "Closed",
			},
			{
				fieldname: "enable_material_request",
				option_label: "Material Request",
				group_label: "Create",
				timing: "submitted",
				condition: (currentFrm) => currentFrm.doc.status !== "Closed",
			},
		];

		helper.run(frm, rules);
	},
});
