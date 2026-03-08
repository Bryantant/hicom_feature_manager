from hicom_feature_manager.workspace_sync.utils import sync_workspace_blocks


PROJECTS_BLOCKS = [
	{
		"after": {
			"label": "Projects",
			"type": "Card Break",
			"link_type": "",
			"link_to": "",
		},
		"before": {
			"label": "Reports",
			"type": "Card Break",
			"link_type": "",
			"link_to": "",
		},
		"rules": [
			{
				"fieldname": "enable_project",
				"target": {
					"label": "Project",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Project",
				},
			},
			{
				"fieldname": "enable_task",
				"target": {
					"label": "Task",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Task",
				},
			},
			{
				"fieldname": "enable_project_template",
				"target": {
					"label": "Project Template",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Project Template",
				},
			},
			{
				"fieldname": "enable_project_update",
				"target": {
					"label": "Project Update",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Project Update",
				},
			},
			{
				"fieldname": "enable_timesheet",
				"target": {
					"label": "Timesheet",
					"type": "Link",
					"link_type": "DocType",
					"link_to": "Timesheet",
				},
			},
		],
	},
]


def after_save(doc, method=None):
	sync_workspace_blocks("Projects", PROJECTS_BLOCKS, doc)
