import { computed, inject } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';

import { NotificationStore } from '../notification/notification.store';
import { AnzeigeStundenaufschreibungMEQService } from '../../services/anzeige-stundenaufschreibung-meq/anzeige-stundenaufschreibung-meq.service';

type AnzeigeStundenaufschreibungMEQState = {
  isInitialized: boolean;
};

const initialState: AnzeigeStundenaufschreibungMEQState = {
  isInitialized: false,
};

export const AnzeigeStundenaufschreibungMEQStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),

  withComputed((store) => ({
  })),

  withMethods(
    (
      store,
      notificationStore = inject(NotificationStore),
      service = inject(AnzeigeStundenaufschreibungMEQService),
    ) => ({
    }),
  ),
);
