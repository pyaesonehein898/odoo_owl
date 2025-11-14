/** @odoo-module **/

import { Component, useState, onWillStart } from "@odoo/owl";
import { registry } from "@web/core/registry";
import { useService } from "@web/core/utils/hooks";


class TodoDashboard extends Component {
    static template = 'todo_dashboard.Dashboard';

    setup() {
        this.orm = useService("orm");

        this.state = useState({
            total: 0,
            done: 0,
            pending: 0,
        });
        this.model = 'todo.app';
        this.fetchData();

    }

    async fetchData() {
        const tasks = await this.orm.call(this.model, 'get_total_tasks', [],{});
        const get_completed_tasks = await this.orm.call(this.model, 'get_completed_tasks', [],{});
        const get_pending_tasks= await this.orm.call(this.model, 'get_pending_tasks', [],{});

        this.state.total = tasks;
        this.state.done = get_completed_tasks;
        this.state.pending = get_pending_tasks;
    }
}


registry.category("actions").add("todo_app.dashboard", TodoDashboard);
