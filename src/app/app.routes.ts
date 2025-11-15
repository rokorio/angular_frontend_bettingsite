import { Routes } from '@angular/router';
import { Matchdetail } from './components/matchdetail/matchdetail';
import { Footballcomponent } from './components/footballcomponent/footballcomponent';

export const routes: Routes = [
    {
        path:'football',
        component:Footballcomponent
    },
    { path: 'football/:id', component: Matchdetail },
];
