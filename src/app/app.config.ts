import { type ApplicationConfig, inject, provideBrowserGlobalErrorListeners, Service } from '@angular/core';
import { Title } from '@angular/platform-browser';
import {
  provideRouter,
  type RouterStateSnapshot,
  TitleStrategy,
  withComponentInputBinding,
  withInMemoryScrolling,
} from '@angular/router';
import { routes } from './app.routes';

/** "Order W-2481 | Freewheel": the title of the route, the id if it has one, and the name. */
@Service()
class PageTitles extends TitleStrategy {
  private readonly title = inject(Title);

  override updateTitle(state: RouterStateSnapshot) {
    let route = state.root;
    while (route.firstChild) route = route.firstChild;
    const title = [this.buildTitle(state), route.params['id']].filter(Boolean).join(' ');
    this.title.setTitle(title ? `${title} | Freewheel` : 'Freewheel');
  }
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
    ),
    { provide: TitleStrategy, useExisting: PageTitles },
  ],
};
