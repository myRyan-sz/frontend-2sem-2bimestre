import { Component } from '@angular/core';

@Component({
  selector: 'app-medias',
  standalone: false,
  templateUrl: './medias.html',
  styleUrl: './medias.css',
})
export class Medias {
  nome: string = '';
  nota1: number = 0;
  nota2: number = 0;
  nota3: number = 0;
  media_final: number = 0;
  mencao: string = '';

  calcularMedia(): void {
    while (
      this.nota1 < 0 || this.nota1 > 10 ||
      this.nota2 < 0 || this.nota2 > 10 ||
      this.nota3 < 0 || this.nota3 > 10
    ) {
      alert("Digite notas válidas entre 0 e 10!");

      this.nota1 = Number(prompt("Digite a primeira nota:"));
      this.nota2 = Number(prompt("Digite a segunda nota:"));
      this.nota3 = Number(prompt("Digite a terceira nota:"));
    }
    this.media_final = (this.nota1 + this.nota2 + this.nota3) / 3;

    if (this.media_final >= 7) {
      this.mencao = 'Aprovado';
    }
    else if (this.media_final >= 5) {
      this.mencao = 'Em recuperação';
    }
    else {
      this.mencao = 'Reprovado';
    }

    console.log('Nome: ', this.nome);
    console.log('Notas: ', this.nota1, this.nota2, this.nota3);
    console.log('Média: ', this.media_final.toFixed(2));
    console.log('Menção: ', this.mencao);
  }

}
