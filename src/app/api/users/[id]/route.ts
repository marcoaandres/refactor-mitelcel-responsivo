import { NextRequest, NextResponse } from 'next/server';

interface paramsProps {
  params: Promise<{ id: string }>;
}
export async function GET(request: NextRequest, {params}: paramsProps) {
  const { id } = await params; 

  const users = [
      {
        id: 'UUID-ABC-1',
        telefono: '2213854074',
        nombre: 'Marco',
        nombreLargo: 'Marco Andrés',
        telefonoEspacios: '221 385 4074',
        registrado: true,
        perfil: 'AMIGO',
        correo: 'marco.andres@orium.com',
        region: '9',
      }
  ];

  const user = users.find((user) => user.id === id );

  if(user){
     return NextResponse.json(user);
  }else{
     return NextResponse.json({ message: 'User not found' }, { status: 404 });
  }

}

