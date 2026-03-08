frappe.ui.form.on("Warranty Claim", {
	refresh(frm) {
		const helper = window.hfm_toggle_helper;
		if (!helper) return;

		const rules = [
			{
				fieldname: "enable_maintenance_visit",
				option_label: "Maintenance Visit",
				manager_doctype: "Maintenance Feature Manager",
				condition: (currentFrm) =>
					!currentFrm.doc.__islocal &&
					["Open", "Work In Progress"].includes(currentFrm.doc.status),
			},
		];

		helper.run(frm, rules);
	},
});
