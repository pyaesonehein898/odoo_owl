{
    'name': 'To-Do App',
    'version': '1.0',
    'depends': ['base','web'],
    'data': [
        'security/ir.model.access.csv',
        'views/todo_app.xml',
        'views/menus.xml'
    ],
    'assets': {
        'web.assets_backend': [
            'todo_app/static/src/xml/dashboard_template.xml',
            'todo_app/static/src/xml/todo_list.xml',
            'todo_app/static/src/js/*.js',
        ],
    },
    # 'installable': True,
    # 'application': True,
}