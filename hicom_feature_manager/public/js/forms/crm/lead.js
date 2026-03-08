frappe.ui.form.on("Lead", {
	refresh(frm) {
		const helper = window.hfm_toggle_helper;
		if (!helper) return;

		const rules = [
			{
				fieldname: "enable_opportunity",
				option_label: "Opportunity",
				group_label: "Create",
				condition: (currentFrm) =>
					!currentFrm.is_new() &&
					currentFrm.doc.__onload &&
					!currentFrm.doc.__onload.is_customer,
			},
			{
				fieldname: "enable_prospect",
				option_label: "Prospect",
				group_label: "Create",
				condition: (currentFrm) =>
					!currentFrm.is_new() &&
					currentFrm.doc.__onload &&
					!currentFrm.doc.__onload.is_customer &&
					currentFrm.doc.__onload.linked_prospects &&
					!currentFrm.doc.__onload.linked_prospects.length,
			},
			{
				fieldname: "enable_quotation",
				option_label: "Quotation",
				group_label: "Create",
				condition: (currentFrm) =>
					!currentFrm.is_new() &&
					currentFrm.doc.__onload &&
					!currentFrm.doc.__onload.is_customer,
			},
		];

		helper.run(frm, rules);
	},
});

