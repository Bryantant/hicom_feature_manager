frappe.ui.form.on("Work Order", {
	refresh(frm) {
		const helper = window.hfm_toggle_helper;
		if (!helper) return;

		const rules = [
			{
				fieldname: "enable_job_card",
				option_label: "Create Job Card",
				timing: "submitted",
			},
			{
				fieldname: "enable_bom",
				option_label: "BOM",
				group_label: "Create",
				timing: "submitted",
				condition: (currentFrm) =>
					currentFrm.doc.status === "Completed" &&
					currentFrm.doc.__onload &&
					currentFrm.doc.__onload.backflush_raw_materials_based_on ===
						"Material Transferred for Manufacture",
			},
		];

		helper.run(frm, rules);
	},
});
