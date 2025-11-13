import { Conta } from "../model/Conta";
import { ContaRepository } from "../repository/ContaRepository";
import { colors } from "../util/Colors";

export class ContaController implements ContaRepository {

    private listaContas: Array<Conta> = new Array<Conta>();
    numero: number = 0;
    
    procurarPorNumero(numero: number): void {
        let buscaConta = this.buscarNoArray(numero);
        if (buscaConta != null) {
            buscaConta.visualizar();
        } else {
            console.log(colors.fg.red, "\nConta número: " + numero + 
            " não encontrada!", colors.reset);
        }
    }
    listarTodas():void {
        for (let conta of this.listaContas) {
            conta.visualizar();
        }
    }
    cadastrar(conta: Conta): void {
        this.listaContas.push(conta);
        console.log(colors.fg.greenstrong, "\nConta numero: " + conta.numero + 
            " cadastrada com sucesso!", colors.reset);
    }
    public gerarNumero(): number {
        return ++this.numero;
    }
    public buscarNoArray(numero: number): Conta | null {
        for (let conta of this.listaContas) {
            if (conta.numero === numero) {
                return conta;
            }
        }
        return null;
    }
    atualizar(conta: Conta): void {
        let buscaConta = this.buscarNoArray(conta.numero);
        if (buscaConta != null) {
           this.listaContas[this.listaContas.indexOf(buscaConta)] = conta;
           console.log(colors.fg.green, "\nConta número: " + conta.numero +
           " atualizada com sucesso!", colors.reset);
           } else { 
            console.log(colors.fg.red, "\nConta número: " + conta.numero +
            " não encontrada!", colors.reset);
        }
    }
    deletar(numero: number): void {
        let buscaConta = this.buscarNoArray(numero);
        if (buscaConta != null) {
              this.listaContas.splice(this.listaContas.indexOf(buscaConta), 1);
                console.log(colors.fg.green, "\nConta número: " + numero + " apagada com sucesso!", colors.reset);
        } else {
            console.log(colors.fg.red, "\nConta número: " + numero +
            " não encontrada!", colors.reset);
        }       
    }
    public sacar(numero: number, valor: number): void {
        let conta = this.buscarNoArray(numero);

        if (conta != null) {
            if (conta.sacar(valor) == true) {
                console.log(colors.fg.green, "\nSaque de R$ " + valor +
                " realizado com sucesso na conta número: " + numero, colors.reset);
            }
        } else {
            console.log(colors.fg.red, "\nConta número: " + numero +
            " não encontrada!", colors.reset);  
        }

    }
    public depositar(numero: number, valor: number): void {
        let conta = this.buscarNoArray(numero);

        if (conta != null) {
            conta.depositar(valor);
            console.log(colors.fg.green, "\nDepósito de R$ " + valor +
            " realizado com sucesso na conta número: " + numero, colors.reset);
        } else {
            console.log(colors.fg.red, "\nConta número: " + numero +
            " não encontrada!", colors.reset);  
        }
    }
    public transferir(numeroDeOrigem: number, numeroDeposito: number, valor: number): void {
        let contaDeOrigem = this.buscarNoArray(numeroDeOrigem);
        let contaDeDeposito = this.buscarNoArray(numeroDeposito);   
        if (contaDeOrigem != null && contaDeDeposito != null) {
            if (contaDeOrigem.sacar(valor) == true) {
                contaDeDeposito.depositar(valor);
                console.log(colors.fg.green, "\nTransferência de R$ " + valor +
                " realizada com sucesso da conta número: " + numeroDeOrigem +
                " para a conta número: " + numeroDeposito, colors.reset);
            }
        } else {
            console.log(colors.fg.red, "\nConta de origem " + numeroDeOrigem + " ou destino " 
                + numeroDeposito + " não encontrada!", colors.reset);
        }
    }
}