import { render } from 'preact';
import '@fontsource-variable/inter';
import '@fontsource/barlow-condensed/500.css';
import '@fontsource/barlow-condensed/600.css';
import '@fontsource/barlow-condensed/700.css';
import '@fontsource/barlow-condensed/800.css';
import '@fontsource/barlow-condensed/700-italic.css';
import '@fontsource/barlow-condensed/800-italic.css';
import './styles/tokens.css';
import './styles/app.css';
import { App } from './app/App';
import { init } from './data/store';
import { registerSW } from './app/pwa';

void init();
registerSW();
render(<App />, document.getElementById('app')!);
