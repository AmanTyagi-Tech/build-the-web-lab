import test from 'node:test';
import assert from 'node:assert/strict';
import { searchIndex, filterProjects } from '../../js/search.js';

const sampleEntries = [
  { type: 'Stage', id: 'S04', title: 'S04: Layout and Responsive Design', subtitle: 'Fast Track', href: '#/stage/S04', keywords: 'flexbox grid media queries' },
  { type: 'Lesson', id: 'S06-L02', title: 'Events, Bubbling & Event Delegation', subtitle: 'S06', href: '#/lesson/S06-L02', keywords: 'addeventlistener closest click' },
  { type: 'Project', id: 'PRJ-FND-05', title: 'Project: Calculator', subtitle: 'Foundations', href: '#/projects', keywords: 'javascript dom keyboard state' },
];

test('searchIndex returns empty array on blank query', () => {
  assert.deepEqual(searchIndex(sampleEntries, '   '), []);
});

test('searchIndex matches exact IDs, multi-word queries, and ignores regex/HTML chars', () => {
  assert.equal(searchIndex(sampleEntries, 'S04')[0].id, 'S04');
  assert.equal(searchIndex(sampleEntries, 'event delegation')[0].id, 'S06-L02');
  assert.equal(searchIndex(sampleEntries, 'grid flexbox')[0].id, 'S04');
  assert.deepEqual(searchIndex(sampleEntries, '<img src=x onerror=alert(1)>'), []);
});

const sampleProjects = [
  { id: 'P1', title: 'Recipes', path: 'Foundations', difficultyKey: 'beginner', statusKey: 'required', technologies: ['HTML'], stageIds: ['S02'], skills: 'semantics', extension: 'figure' },
  { id: 'P2', title: 'Admin Dashboard', path: 'Intermediate HTML and CSS', difficultyKey: 'intermediate', statusKey: 'recommended', technologies: ['Grid'], stageIds: ['S04'], skills: '2d layout', extension: 'drawer' },
  { id: 'P3', title: 'HashMap', path: 'JavaScript', difficultyKey: 'advanced', statusKey: 'optional', technologies: ['JS'], stageIds: ['E03'], skills: 'hashing', extension: 'bench' },
];

test('filterProjects composes path, difficulty, status, and text query with AND logic', () => {
  assert.equal(filterProjects(sampleProjects, {}).length, 3);
  assert.equal(filterProjects(sampleProjects, { path: 'Foundations', difficulty: 'beginner', status: 'required' }).length, 1);
  assert.equal(filterProjects(sampleProjects, { path: 'Foundations', difficulty: 'advanced' }).length, 0);
  assert.equal(filterProjects(sampleProjects, { query: 'grid dashboard' })[0].id, 'P2');
});
