import { Conta } from "../model/Conta"; 

export interface ContaRepository {
    //CRUD da conta
    procurarPorNumero(numero: number): void;
    listarTodas(): void;
    cadastrar(conta: Conta): void;
    atualizar(conta: Conta): void;
    deletar(numero: number): void;
    //listarTodasAsContas(): Conta;
    //cadastrarConta(conta: Conta): void;
    //atualizarConta(numero: number): void;

    //metodos bancarios
    sacar(numero: number, valor: number): void;
    depositar(numero: number, valor: number): void;
    transferir(numeroDeOrigem: number, numeroDeposito: number, valor: number): void;
}