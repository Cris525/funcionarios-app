import { Component, OnInit } from '@angular/core';
import { FuncionarioService } from '../../services/funcionario.service';
import { Funcionario } from '../../models/funcionario';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-funcionario-list',
  imports: [CommonModule, RouterModule],
  templateUrl: './funcionario-list.component.html'
})
export class FuncionarioListComponent implements OnInit {

  funcionarios: Funcionario[] = [];

  constructor(private funcionarioService: FuncionarioService) {}

  ngOnInit(): void {
    this.cargarFuncionarios();
  }

  cargarFuncionarios() {
    this.funcionarioService.getFuncionarios().subscribe(data => {      
      this.funcionarios = data;
    });
  }

  eliminar(id: number) {
    this.funcionarioService.eliminarFuncionario(id).subscribe(() => {
      this.cargarFuncionarios();
    });
  }
}