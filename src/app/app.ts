import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {

  protected readonly title = signal('calcularMedia');

  nome = '';
  nota1: number | null = null;
  nota2: number | null = null;
  nota3: number | null = null;

  media: number | null = null;
  situacao = '';
  classeSituacao = '';
  mensagemErro = '';

  calcularMedia() {

  this.mensagemErro = '';

  if (
    !this.nome ||
    this.nota1 === null ||
    this.nota2 === null ||
    this.nota3 === null
  ) {
    this.mensagemErro = 'Preencha todos os campos!';
    return;
  }

  if (
    this.nota1 < 0 || this.nota1 > 10 ||
    this.nota2 < 0 || this.nota2 > 10 ||
    this.nota3 < 0 || this.nota3 > 10
  ) {
    this.mensagemErro = 'As notas devem estar entre 0 e 10!';
    return;
  }

  this.media = Number(((this.nota1 + this.nota2 + this.nota3) / 3).toFixed(1));

  if (this.media >= 7) {
    this.situacao = 'APROVADO';
    this.classeSituacao = 'aprovado';
  } else if (this.media >= 5) {
    this.situacao = 'RECUPERAÇÃO';
    this.classeSituacao = 'recuperacao';
  } else {
    this.situacao = 'REPROVADO';
    this.classeSituacao = 'reprovado';
  }
}

limpar() {
  this.nome = '';

  this.nota1 = null;
  this.nota2 = null;
  this.nota3 = null;

  this.media = null;
  this.situacao = '';
  this.classeSituacao = '';
  this.mensagemErro = '';
}

}