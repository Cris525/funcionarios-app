import { RouterModule, Routes } from '@angular/router';
import { FuncionarioListComponent } from './components/funcionario-list/funcionario-list.component';
import { FuncionarioFormComponent } from './components/funcionario-form/funcionario-form.component';
import { NgModule } from '@angular/core';

export const routes: Routes = [
  { path: '', component: FuncionarioListComponent },
  { path: 'crear', component: FuncionarioFormComponent },
  { path: 'editar/:id', component: FuncionarioFormComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}


