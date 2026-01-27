declare module "pdfmake/interfaces" {
  export interface TDocumentDefinitions {
    pageSize?: string | { width: number; height: number };
    pageOrientation?: "portrait" | "landscape";
    pageMargins?: number | [number, number] | [number, number, number, number];
    content: Content | Content[];
    styles?: Record<string, Style>;
    defaultStyle?: Style;
    header?:
      | Content
      | ((
          currentPage: number,
          pageCount: number,
          pageSize: PageSize,
        ) => Content);
    footer?:
      | Content
      | ((
          currentPage: number,
          pageCount: number,
          pageSize: PageSize,
        ) => Content);
    background?:
      | Content
      | ((currentPage: number, pageCount: number) => Content);
    images?: Record<string, string>;
    compress?: boolean;
    userPassword?: string;
    ownerPassword?: string;
    permissions?: {
      printing?: "highResolution" | "lowResolution";
      modifying?: boolean;
      copying?: boolean;
      annotating?: boolean;
      fillingForms?: boolean;
      contentAccessibility?: boolean;
      documentAssembly?: boolean;
    };
  }

  export interface PageSize {
    width: number;
    height: number;
    orientation: "portrait" | "landscape";
  }

  export interface Style {
    fontSize?: number;
    bold?: boolean;
    italics?: boolean;
    alignment?: "left" | "center" | "right" | "justify";
    color?: string;
    background?: string;
    lineHeight?: number;
    characterSpacing?: number;
    font?: string;
    margin?: number | [number, number] | [number, number, number, number];
    [key: string]: unknown;
  }

  export type Content =
    | string
    | ContentText
    | ContentColumns
    | ContentStack
    | ContentUnorderedList
    | ContentOrderedList
    | ContentTable
    | ContentImage
    | ContentCanvas
    | ContentSvg
    | ContentQr
    | ContentToc
    | Record<string, unknown>;

  export interface ContentBase {
    style?: string | string[];
    margin?: number | [number, number] | [number, number, number, number];
    absolutePosition?: { x: number; y: number };
    relativePosition?: { x: number; y: number };
    pageBreak?: "before" | "after";
    pageOrientation?: "portrait" | "landscape";
    headlineLevel?: number;
    id?: string;
    tocItem?: boolean | string | string[];
  }

  export interface ContentText extends ContentBase {
    text: Content | Content[];
    alignment?: "left" | "center" | "right" | "justify";
    bold?: boolean;
    italics?: boolean;
    fontSize?: number;
    font?: string;
    color?: string;
    background?: string;
    lineHeight?: number;
    characterSpacing?: number;
    noWrap?: boolean;
    decoration?: "underline" | "lineThrough" | "overline";
    decorationStyle?: "dashed" | "dotted" | "double" | "wavy";
    decorationColor?: string;
    leadingIndent?: number;
  }

  export interface ContentColumns extends ContentBase {
    columns: Column[];
    columnGap?: number;
  }

  export type Column =
    | Content
    | {
        width: number | string | "auto" | "*";
        text?: Content;
        stack?: Content[];
        [key: string]: unknown;
      };

  export interface ContentStack extends ContentBase {
    stack: Content[];
  }

  export interface ContentUnorderedList extends ContentBase {
    ul: Content[];
    type?: "square" | "circle" | "none";
  }

  export interface ContentOrderedList extends ContentBase {
    ol: Content[];
    type?:
      | "lower-alpha"
      | "upper-alpha"
      | "lower-roman"
      | "upper-roman"
      | "none";
    separator?: string | [string, string];
    reversed?: boolean;
    start?: number;
  }

  export interface ContentTable extends ContentBase {
    table: {
      headerRows?: number;
      widths?: (number | string | "auto" | "*")[];
      heights?: (number | string | "auto" | ((row: number) => number))[];
      body: Content[][];
      dontBreakRows?: boolean;
      keepWithHeaderRows?: number;
    };
    layout?: string | TableLayout;
  }

  export interface TableLayout {
    hLineWidth?: (i: number, node: TableNode) => number;
    vLineWidth?: (i: number, node: TableNode) => number;
    hLineColor?: (i: number, node: TableNode) => string;
    vLineColor?: (i: number, node: TableNode) => string;
    hLineStyle?: (
      i: number,
      node: TableNode,
    ) => { dash?: { length: number; space?: number } } | null;
    vLineStyle?: (
      i: number,
      node: TableNode,
    ) => { dash?: { length: number; space?: number } } | null;
    paddingLeft?: (i: number, node: TableNode) => number;
    paddingRight?: (i: number, node: TableNode) => number;
    paddingTop?: (i: number, node: TableNode) => number;
    paddingBottom?: (i: number, node: TableNode) => number;
    fillColor?: (
      rowIndex: number,
      node: TableNode,
      columnIndex: number,
    ) => string | null;
    fillOpacity?: (
      rowIndex: number,
      node: TableNode,
      columnIndex: number,
    ) => number;
    defaultBorder?: boolean;
  }

  export interface TableNode {
    table: {
      body: Content[][];
      widths?: (number | string | "auto" | "*")[];
      heights?: (number | string | "auto" | ((row: number) => number))[];
    };
  }

  export interface ContentImage extends ContentBase {
    image: string;
    width?: number;
    height?: number;
    fit?: [number, number];
    cover?: {
      width: number;
      height: number;
      align?: "left" | "center" | "right";
      valign?: "top" | "center" | "bottom";
    };
    link?: string;
    linkToPage?: number;
    linkToDestination?: string;
  }

  export interface ContentCanvas extends ContentBase {
    canvas: CanvasElement[];
  }

  export type CanvasElement =
    | CanvasRect
    | CanvasLine
    | CanvasEllipse
    | CanvasPolyline;

  export interface CanvasRect {
    type: "rect";
    x: number;
    y: number;
    w: number;
    h: number;
    r?: number;
    dash?: { length: number; space?: number };
    lineWidth?: number;
    lineColor?: string;
    color?: string;
    linearGradient?: string[];
  }

  export interface CanvasLine {
    type: "line";
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    dash?: { length: number; space?: number };
    lineWidth?: number;
    lineColor?: string;
    lineCap?: "round" | "square" | "butt";
  }

  export interface CanvasEllipse {
    type: "ellipse";
    x: number;
    y: number;
    r1: number;
    r2?: number;
    dash?: { length: number; space?: number };
    lineWidth?: number;
    lineColor?: string;
    color?: string;
    linearGradient?: string[];
  }

  export interface CanvasPolyline {
    type: "polyline";
    points: Array<{ x: number; y: number }>;
    closePath?: boolean;
    dash?: { length: number; space?: number };
    lineWidth?: number;
    lineColor?: string;
    color?: string;
    linearGradient?: string[];
  }

  export interface ContentSvg extends ContentBase {
    svg: string;
    width?: number;
    height?: number;
    fit?: [number, number];
  }

  export interface ContentQr extends ContentBase {
    qr: string;
    foreground?: string;
    background?: string;
    fit?: number;
    eccLevel?: "L" | "M" | "Q" | "H";
    mode?: "numeric" | "alphanumeric" | "octet";
    version?: number;
    mask?: number;
  }

  export interface ContentToc extends ContentBase {
    toc: {
      title?: Content;
      textStyle?: Style;
      numberStyle?: Style;
      textMargin?: number | [number, number, number, number];
    };
  }

  export interface TCreatedPdf {
    download(filename?: string, callback?: () => void, options?: unknown): void;
    open(options?: unknown, window?: Window | null): void;
    print(options?: unknown, window?: Window | null): void;
    getBlob(callback: (blob: Blob) => void, options?: unknown): void;
    getBase64(callback: (base64: string) => void, options?: unknown): void;
    getBuffer(callback: (buffer: ArrayBuffer) => void, options?: unknown): void;
    getDataUrl(callback: (dataUrl: string) => void, options?: unknown): void;
  }
}

declare module "pdfmake/build/pdfmake" {
  import { TDocumentDefinitions, TCreatedPdf } from "pdfmake/interfaces";

  interface IPdfMake {
    createPdf(documentDefinitions: TDocumentDefinitions): TCreatedPdf;
    vfs: Record<string, string>;
  }

  const pdfMake: IPdfMake;
  export default pdfMake;
}

declare module "pdfmake/build/vfs_fonts" {
  const vfsFonts: Record<string, string>;
  export default vfsFonts;
}
