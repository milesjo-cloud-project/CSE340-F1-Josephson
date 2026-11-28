import { getSiteStats } from '../models/stats.js';
import { getAllQuestions } from '../models/questions.js';
import { getAllComments } from '../models/comments.js';

export async function showEditorDashboard(req, res) {
    const [stats, questions, comments] = await Promise.all([
        getSiteStats(),
        getAllQuestions(),
        getAllComments(),
    ]);

    res.render('editor-dashboard', {
        title: 'Editor Dashboard',
        stats,
        waiting: questions.filter((q) => q.status === 'submitted').slice(0, 5),
        recentComments: comments.slice(0, 5),
    });
}