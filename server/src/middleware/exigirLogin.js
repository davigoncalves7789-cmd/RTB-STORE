import { supabase } from '../config/supabase.js';

export async function exigirLogin(req, res, next) {
  if (process.env.EXIGIR_LOGIN !== 'true') {
    req.usuario = { id: null, email: null };
    return next();
  }

  const cabecalho = req.headers.authorization ?? '';
  const token = cabecalho.startsWith('Bearer ') ? cabecalho.slice(7) : null;

  if (!token) {
    return res.status(401).json({ erro: 'Faça login para continuar.' });
  }

  try {
    const { data, error } = await supabase.auth.getUser(token);

    if (error || !data.user) {
      return res.status(401).json({ erro: 'Sessão inválida. Entre novamente.' });
    }

    req.usuario = { id: data.user.id, email: data.user.email };
    next();
  } catch {
    res.status(503).json({ erro: 'Não foi possível verificar o login agora.' });
  }
}