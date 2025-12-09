import { Request, Response }from "express";
import { LivroRepository } from "../repository/LivroRepository";

export class LivroController {
    async criar(req: Request, res: Response) {
        try {
            const { titulo, autor, isbn, anoPublicacao, disponivel } = req.body;

            if (!titulo || !autor || !isbn) {
                return res.status(400).json({ mensagem: "Título, autor e ISBN são obrigatórios." });
            }

            const livro = LivroRepository.create({
                titulo,
                autor,
                isbn,
                anoPublicacao,
                disponivel,
            });

            await LivroRepository.save(livro);
            return res.status(201).json(livro);

        } catch (error) {
            return res.status(500).json({ erro: error });
        }
    }

    async buscarPorId(req: Request, res: Response) {
        const id = Number(req.params.id);

        const livro = await LivroRepository.findOneBy({ id });

        if (!livro) {
            return res.status(404).json({ mensagem: "Livro não encontrado." });
        }

        return res.json(livro);
    }

    async atualizar(req: Request, res: Response) {
        const id = Number(req.params.id);
        const dados = req.body;

        const livro = await LivroRepository.findOneBy({ id });

        if (!livro) {
            return res.status(404).json({ mensagem: "Livro não encontrado." });
        } 
        Object.assign(livro, dados);

        await LivroRepository.save(livro);

        return res.json(livro);
    }

    async remover(req: Request, res: Response) {
        const id = Number(req.params.id);

        const livro = await LivroRepository.findOneBy({ id });

        if (!livro) {
            return res.status(404).json({ mensagem: "Livro não encontrado." });
        }

        await LivroRepository.detele(id);

        return res.status(204).send();
    }
}