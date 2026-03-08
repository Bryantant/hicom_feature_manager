frappe.ui.form.on("Project Issue", {
	refresh(frm) {
		const helper = window.hfm_toggle_helper;
		if (!helper) return;

		helper.run(frm, []);
	},
});

