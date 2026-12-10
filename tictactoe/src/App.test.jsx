import React from 'react';
import ReactDOM from 'react-dom';
import { act } from 'react-dom/test-utils';
import { MemoryRouter } from 'react-router-dom';
import { Scoreboard } from './components/scoreboard';

it('renders recent games and a link to the board', async () => {
  const div = document.createElement('div');
  document.body.appendChild(div);
  try {
    await act(async () => {
      ReactDOM.render(<MemoryRouter><Scoreboard /></MemoryRouter>, div);
    });
    expect(div.querySelector('h1').textContent).toBe('Recent games:');
    expect(div.querySelector('a').getAttribute('href')).toBe('/board');
  } finally {
    ReactDOM.unmountComponentAtNode(div);
    div.remove();
  }
});
