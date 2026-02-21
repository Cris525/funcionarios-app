import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { FuncionarioService } from '../../services/funcionario.service';

@Component({
  selector: 'app-funcionario-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './funcionario-form.component.html'
})
export class FuncionarioFormComponent implements OnInit {

  private fb = inject(FormBuilder);
  private service = inject(FuncionarioService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  funcionarioForm = this.fb.group({
    id: [null as number | null],
    nombre: ['', Validators.required],
    apellido: ['', Validators.required],
    cargo: ['', Validators.required],
    dependencia: ['', Validators.required],
    fechaIngreso: ['', Validators.required],
    salario: [0, [Validators.required, Validators.min(0)]]
  });

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.service.getFuncionario(+id).subscribe(data => {
        this.funcionarioForm.patchValue(data);
      });
    }
  }

  guardar() {
    const funcionario = this.funcionarioForm.getRawValue();

    if (funcionario.id) {
      this.service.actualizarFuncionario(funcionario.id, funcionario)
        .subscribe(() => this.router.navigate(['/']));
    } else {
      this.service.crearFuncionario(funcionario)
        .subscribe(() => this.router.navigate(['/']));
    }
  }
}