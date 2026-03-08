app_name = "hicom_feature_manager"
app_title = "Hicom Feature Manager"
app_publisher = "Hicom System"
app_description = "App for control System Feature"
app_email = "h1com.syst3m@gmail.com"
app_license = "mit"

# Apps
# ------------------

# required_apps = []

# Each item in the list will be shown as an app in the apps page
# add_to_apps_screen = [
# 	{
# 		"name": "hicom_feature_manager",
# 		"logo": "/assets/hicom_feature_manager/logo.png",
# 		"title": "Hicom Feature Manager",
# 		"route": "/hicom_feature_manager",
# 		"has_permission": "hicom_feature_manager.api.permission.has_app_permission"
# 	}
# ]

# Includes in <head>
# ------------------

# include js, css files in header of desk.html
# app_include_css = "/assets/hicom_feature_manager/css/hicom_feature_manager.css"
app_include_js = "/assets/hicom_feature_manager/js/hfm_toggle_helper.js"

# include js, css files in header of web template
# web_include_css = "/assets/hicom_feature_manager/css/hicom_feature_manager.css"
# web_include_js = "/assets/hicom_feature_manager/js/hicom_feature_manager.js"

# include custom scss in every website theme (without file extension ".scss")
# website_theme_scss = "hicom_feature_manager/public/scss/website"

# include js, css files in header of web form
# webform_include_js = {"doctype": "public/js/doctype.js"}
# webform_include_css = {"doctype": "public/css/doctype.css"}

# include js in page
# page_js = {"page" : "public/js/file.js"}

# include js in doctype views
doctype_js = {
	"Quotation": "public/js/forms/selling/quotation.js",
	"Sales Order": "public/js/forms/selling/sales_order.js",
	"Delivery Note": "public/js/forms/selling/delivery_note.js",
	"Sales Invoice": [
		"public/js/forms/selling/sales_invoice.js",
		"public/js/forms/accounts/sales_invoice.js",
	],
	"POS Invoice": "public/js/forms/selling/pos_invoice.js",
	"Supplier Quotation": "public/js/forms/buying/supplier_quotation.js",
	"Purchase Order": "public/js/forms/buying/purchase_order.js",
	"Purchase Receipt": "public/js/forms/buying/purchase_receipt.js",
	"Purchase Invoice": [
		"public/js/forms/buying/purchase_invoice.js",
		"public/js/forms/accounts/purchase_invoice.js",
	],
	"Stock Entry": "public/js/forms/stock/stock_entry.js",
	"Pick List": "public/js/forms/stock/pick_list.js",
	"Packing Slip": "public/js/forms/stock/packing_slip.js",
	"Quality Inspection": "public/js/forms/stock/quality_inspection.js",
	"Delivery Trip": "public/js/forms/stock/delivery_trip.js",
	"Shipment": "public/js/forms/stock/shipment.js",
	"Payment Entry": "public/js/forms/accounts/payment_entry.js",
	"Payment Request": "public/js/forms/accounts/payment_request.js",
	"Journal Entry": "public/js/forms/accounts/journal_entry.js",
	"Dunning": "public/js/forms/accounts/dunning.js",
	"BOM": "public/js/forms/manufacturing/bom.js",
	"Work Order": "public/js/forms/manufacturing/work_order.js",
	"Job Card": "public/js/forms/manufacturing/job_card.js",
	"Production Plan": "public/js/forms/manufacturing/production_plan.js",
	"Subcontracting Order": "public/js/forms/manufacturing/subcontracting_order.js",
	"Lead": "public/js/forms/crm/lead.js",
	"Opportunity": "public/js/forms/crm/opportunity.js",
	"Prospect": "public/js/forms/crm/prospect.js",
	"Project": "public/js/forms/projects/project.js",
	"Task": "public/js/forms/projects/task.js",
	"Timesheet": "public/js/forms/projects/timesheet.js",
	"Project Issue": "public/js/forms/projects/project_issue.js",
	"Project Template": "public/js/forms/projects/project_template.js",
	"Issue": "public/js/forms/support/issue.js",
	"Warranty Claim": "public/js/forms/support/warranty_claim.js",
	"Service Level Agreement": "public/js/forms/support/service_level_agreement.js",
	"Asset": "public/js/forms/assets/asset.js",
	"Asset Repair": "public/js/forms/assets/asset_repair.js",
	"Asset Movement": "public/js/forms/assets/asset_movement.js",
	"Asset Value Adjustment": "public/js/forms/assets/asset_value_adjustment.js",
	"Asset Capitalization": "public/js/forms/assets/asset_capitalization.js",
	"Asset Category": "public/js/forms/assets/asset_category.js",
	"Maintenance Schedule": "public/js/forms/maintenance/maintenance_schedule.js",
	"Maintenance Visit": "public/js/forms/maintenance/maintenance_visit.js",
}
# doctype_list_js = {"doctype" : "public/js/doctype_list.js"}
# doctype_tree_js = {"doctype" : "public/js/doctype_tree.js"}
# doctype_calendar_js = {"doctype" : "public/js/doctype_calendar.js"}

# Svg Icons
# ------------------
# include app icons in desk
# app_include_icons = "hicom_feature_manager/public/icons.svg"

# Home Pages
# ----------

# application home page (will override Website Settings)
# home_page = "login"

# website user home page (by Role)
# role_home_page = {
# 	"Role": "home_page"
# }

# Generators
# ----------

# automatically create page for each record of this doctype
# website_generators = ["Web Page"]

# Jinja
# ----------

# add methods and filters to jinja environment
# jinja = {
# 	"methods": "hicom_feature_manager.utils.jinja_methods",
# 	"filters": "hicom_feature_manager.utils.jinja_filters"
# }

# Installation
# ------------

# before_install = "hicom_feature_manager.install.before_install"
# after_install = "hicom_feature_manager.install.after_install"

# Uninstallation
# ------------

# before_uninstall = "hicom_feature_manager.uninstall.before_uninstall"
# after_uninstall = "hicom_feature_manager.uninstall.after_uninstall"

# Integration Setup
# ------------------
# To set up dependencies/integrations with other apps
# Name of the app being installed is passed as an argument

# before_app_install = "hicom_feature_manager.utils.before_app_install"
# after_app_install = "hicom_feature_manager.utils.after_app_install"

# Integration Cleanup
# -------------------
# To clean up dependencies/integrations with other apps
# Name of the app being uninstalled is passed as an argument

# before_app_uninstall = "hicom_feature_manager.utils.before_app_uninstall"
# after_app_uninstall = "hicom_feature_manager.utils.after_app_uninstall"

# Desk Notifications
# ------------------
# See frappe.core.notifications.get_notification_config

# notification_config = "hicom_feature_manager.notifications.get_notification_config"

# Permissions
# -----------
# Permissions evaluated in scripted ways

# permission_query_conditions = {
# 	"Event": "frappe.desk.doctype.event.event.get_permission_query_conditions",
# }
#
# has_permission = {
# 	"Event": "frappe.desk.doctype.event.event.has_permission",
# }

# DocType Class
# ---------------
# Override standard doctype classes

# override_doctype_class = {
# 	"ToDo": "custom_app.overrides.CustomToDo"
# }

# Document Events
# ---------------
# Hook on document methods and events

doc_events = {
	"Selling Feature Manager": {
		"on_update": "hicom_feature_manager.workspace_sync.selling.after_save",
	},
	"Buying Feature Manager": {
		"on_update": "hicom_feature_manager.workspace_sync.buying.after_save",
	},
	"Stock Feature Manager": {
		"on_update": "hicom_feature_manager.workspace_sync.stock.after_save",
	},
	"Accounts Feature Manager": {
		"on_update": "hicom_feature_manager.workspace_sync.accounts.after_save",
	},
	"Manufacturing Feature Manager": {
		"on_update": "hicom_feature_manager.workspace_sync.manufacturing.after_save",
	},
	"CRM Feature Manager": {
		"on_update": "hicom_feature_manager.workspace_sync.crm.after_save",
	},
	"Projects Feature Manager": {
		"on_update": "hicom_feature_manager.workspace_sync.projects.after_save",
	},
	"Support Feature Manager": {
		"on_update": "hicom_feature_manager.workspace_sync.support.after_save",
	},
	"Assets Feature Manager": {
		"on_update": "hicom_feature_manager.workspace_sync.assets.after_save",
	},
	"Maintenance Feature Manager": {
		"on_update": "hicom_feature_manager.workspace_sync.maintenance.after_save",
	},
}

# Scheduled Tasks
# ---------------

# scheduler_events = {
# 	"all": [
# 		"hicom_feature_manager.tasks.all"
# 	],
# 	"daily": [
# 		"hicom_feature_manager.tasks.daily"
# 	],
# 	"hourly": [
# 		"hicom_feature_manager.tasks.hourly"
# 	],
# 	"weekly": [
# 		"hicom_feature_manager.tasks.weekly"
# 	],
# 	"monthly": [
# 		"hicom_feature_manager.tasks.monthly"
# 	],
# }

# Testing
# -------

# before_tests = "hicom_feature_manager.install.before_tests"

# Overriding Methods
# ------------------------------
#
# override_whitelisted_methods = {
# 	"frappe.desk.doctype.event.event.get_events": "hicom_feature_manager.event.get_events"
# }
#
# each overriding function accepts a `data` argument;
# generated from the base implementation of the doctype dashboard,
# along with any modifications made in other Frappe apps
# override_doctype_dashboards = {
# 	"Task": "hicom_feature_manager.task.get_dashboard_data"
# }

# exempt linked doctypes from being automatically cancelled
#
# auto_cancel_exempted_doctypes = ["Auto Repeat"]

# Ignore links to specified DocTypes when deleting documents
# -----------------------------------------------------------

# ignore_links_on_delete = ["Communication", "ToDo"]

# Request Events
# ----------------
# before_request = ["hicom_feature_manager.utils.before_request"]
# after_request = ["hicom_feature_manager.utils.after_request"]

# Job Events
# ----------
# before_job = ["hicom_feature_manager.utils.before_job"]
# after_job = ["hicom_feature_manager.utils.after_job"]

# User Data Protection
# --------------------

# user_data_fields = [
# 	{
# 		"doctype": "{doctype_1}",
# 		"filter_by": "{filter_by}",
# 		"redact_fields": ["{field_1}", "{field_2}"],
# 		"partial": 1,
# 	},
# 	{
# 		"doctype": "{doctype_2}",
# 		"filter_by": "{filter_by}",
# 		"partial": 1,
# 	},
# 	{
# 		"doctype": "{doctype_3}",
# 		"strict": False,
# 	},
# 	{
# 		"doctype": "{doctype_4}"
# 	}
# ]

# Authentication and authorization
# --------------------------------

# auth_hooks = [
# 	"hicom_feature_manager.auth.validate"
# ]

# Automatically update python controller files with type annotations for this app.
# export_python_type_annotations = True

# default_log_clearing_doctypes = {
# 	"Logging DocType Name": 30  # days to retain logs
# }

# Translation
# ------------
# List of apps whose translatable strings should be excluded from this app's translations.
# ignore_translatable_strings_from = []
