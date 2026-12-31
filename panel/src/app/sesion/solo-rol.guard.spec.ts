import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, RedirectCommand, RouterStateSnapshot } from '@angular/router';
import { Sesion, Usuario } from './sesion';
import { soloRol } from './solo-rol.guard';

const empresa: Usuario = { email: 'a@example.com', rol: 'empresa' };
const cliente: Usuario = { email: 'a@example.com', rol: 'cliente' };

describe('soloRol', () => {
  let destino: string | null;

  // Ejecuta el guard con una sesión de mentira, sin llamar a la API.
  function entrar(rol: 'cliente' | 'empresa', usuario: () => Promise<Usuario | null>) {
    destino = null;
    TestBed.configureTestingModule({
      providers: [
        {
          provide: Sesion,
          useValue: { usuario, irA: (d: string) => (destino = d) },
        },
      ],
    });
    return TestBed.runInInjectionContext(() =>
      soloRol(rol)(
        {} as ActivatedRouteSnapshot,
        { url: '/panel/contratos' } as RouterStateSnapshot,
      ),
    );
  }

  it('deja pasar a quien tiene el rol', async () => {
    expect(await entrar('empresa', async () => empresa)).toBe(true);
    expect(destino).toBeNull();
  });

  it('manda a un cliente al marketplace', async () => {
    expect(await entrar('empresa', async () => cliente)).toBe(false);
    expect(destino).toBe('/marketplace');
  });

  it('manda a una empresa a su panel si abre la zona del cliente', async () => {
    expect(await entrar('cliente', async () => empresa)).toBe(false);
    expect(destino).toBe('/panel');
  });

  it('manda al login a quien no tiene sesión y recuerda la página', async () => {
    expect(await entrar('empresa', async () => null)).toBe(false);
    expect(destino).toBe('/login?volver=%2Fpanel%2Fcontratos');
  });

  it('avisa si la API no responde', async () => {
    const resultado = await entrar('empresa', () => Promise.reject(new Error('sin conexión')));
    expect(resultado).toBeInstanceOf(RedirectCommand);
    expect(destino).toBeNull();
  });
});
