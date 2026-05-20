declare module "ogl" {
  export class Renderer {
    gl: WebGLRenderingContext & {
      canvas: HTMLCanvasElement;
      drawingBufferWidth: number;
      drawingBufferHeight: number;
      LINEAR: number;
      CLAMP_TO_EDGE: number;
      deleteTexture(texture: WebGLTexture): void;
    };
    constructor(options?: {
      dpr?: number;
      alpha?: boolean;
      antialias?: boolean;
    });
    setSize(width: number, height: number): void;
    render(options: { scene: Mesh }): void;
  }

  export class Program {
    uniforms: Record<string, { value: unknown }>;
    constructor(
      gl: Renderer["gl"],
      options: { vertex: string; fragment: string; uniforms: Record<string, { value: unknown }> },
    );
  }

  export class Mesh {
    constructor(gl: Renderer["gl"], options: { geometry: Triangle; program: Program });
  }

  export class Triangle {
    constructor(gl: Renderer["gl"]);
  }

  export class Texture {
    texture?: WebGLTexture;
    image: Uint8Array | ImageData;
    width: number;
    height: number;
    needsUpdate?: boolean;
    minFilter: number;
    magFilter: number;
    wrapS: number;
    wrapT: number;
    constructor(
      gl: Renderer["gl"],
      options?: {
        image?: Uint8Array;
        width?: number;
        height?: number;
        generateMipmaps?: boolean;
        flipY?: boolean;
      },
    );
  }
}
