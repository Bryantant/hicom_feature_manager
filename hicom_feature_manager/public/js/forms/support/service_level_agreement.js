frappe.ui.form.on("Service Level Agreement", {
	refresh(frm) {
		const helper = window.hfm_toggle_helper;
		if (!helper) return;

		helper.run(frm, []);
	},
});

