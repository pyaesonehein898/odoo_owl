from odoo import models, fields,api



class TodoApp(models.Model):
    _name = 'todo.app'
    _description = 'To-Do Application'

    name = fields.Char(string='Title', required=True)
    description = fields.Text(string='Description')
    is_done = fields.Boolean(string='Completed', default=False)


    @api.model
    def get_total_tasks(self):
        return self.search_count([]) or 0
    
    @api.model
    def get_completed_tasks(self):
        return self.search_count([('is_done', '=', True)]) or 0
    
    @api.model    
    def get_pending_tasks(self):
        return self.search_count([('is_done', '=', False)]) or 0