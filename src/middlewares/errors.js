function notFound(req,res){ res.status(404).json({error:'Recurso não encontrado.'}); }
function errorHandler(err,req,res,next){
  if (res.headersSent) return next(err);
  console.error(err);
  const status = err.status || (err.code === 'P2002' ? 409 : err.code === 'LIMIT_FILE_SIZE' ? 413 : ['LIMIT_FILE_COUNT','LIMIT_UNEXPECTED_FILE'].includes(err.code) ? 400 : 500);
  res.status(status).json({error: status === 500 ? 'Ocorreu um erro interno.' : (err.message || 'Não foi possível concluir a operação.')});
}
module.exports={notFound,errorHandler};
