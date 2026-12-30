import { TestBed } from '@angular/core/testing';
import {
  ActivatedRouteSnapshot,
  RedirectCommand,
  RouterStateSnapshot,
} from '@angular/router';
import { Sesion, Usuario } from './sesion';
import { soloEmpresa } from './solo-empresa.guard';

describe('soloEmpresa', () => {
  let destino: string | null;

  // Ejecuta el guard con una sesión de mentira, sin llamar a la API.
  function entrar(usuario: () => Promise<Usuario | null>) {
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
      soloEmpresa(
        {} as ActivatedRouteSnapshot,
        { url: '/' } as RouterStateSnapshot,
      ),
    );
  }

  it('deja pasar a una empresa', async () => {
    expect(
      await entrar(async () => ({ email: 'a@example.com', rol: 'empresa' })),
    ).toBe(true);
    expect(destino).toBeNull();
  });

  it('manda a un cliente al marketplace', async () => {
    expect(
      await entrar(async () => ({ email: 'a@example.com', rol: 'cliente' })),
    ).toBe(false);
    expect(destino).toBe('/marketplace');
  });

  it('manda al login a quien no tiene sesión y recuerda la página', async () => {
    expect(await entrar(async () => null)).toBe(false);
    expect(destino).toBe('/login?volver=%2Fpanel%2F');
  });

  it('avisa si la API no responde', async () => {
    const resultado = await entrar(() =>
      Promise.reject(new Error('sin conexión')),
    );
    expect(resultado).toBeInstanceOf(RedirectCommand);
    expect(destino).toBeNull();
  });
});
