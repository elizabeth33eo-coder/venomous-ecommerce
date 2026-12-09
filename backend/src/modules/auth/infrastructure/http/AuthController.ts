import { Request, Response } from "express";
import { GetCurrentUser } from "../../application/GetCurrentUser";
import { LoginUser } from "../../application/LoginUser";
import { RegisterUser } from "../../application/RegisterUser";

export class AuthController {
  constructor(
    private readonly registerUser: RegisterUser,
    private readonly loginUser: LoginUser,
    private readonly getCurrentUser: GetCurrentUser,
  ) {}

  // funciones flecha para que  `this` siga funcionando al pasarlas a las rutas
  register = async (req: Request, res: Response) => {
    res.status(201).json(await this.registerUser.execute(req.body));
  };

  login = async (req: Request, res: Response) => {
    res.status(200).json(await this.loginUser.execute(req.body));
  };

  me = async (_req: Request, res: Response) => {
    res
      .status(200)
      .json(
        await this.getCurrentUser.execute({ userId: res.locals.auth.userId }),
      );
  };
}
