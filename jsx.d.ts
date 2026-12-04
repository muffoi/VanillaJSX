declare namespace JSX {
    //#region JSX built-in types

    type Element = HTMLElement;

    interface IntrinsicElements extends IntrinsicElementMap { }
    
    interface ElementChildrenAttribute {
        children: RawChildren;
    }

    //#endregion

    type IntrinsicElementMap = {
        [K in TagName]: Partial<IntrinsicElement<K>>;
    }
    
    /**
     * JSX Built-in element type
     * @param K Element's tag name
     */
    type IntrinsicElement<K extends TagName> = Omit<
        IntrinsicElementAttributeMap<K>,
        keyof IntrinsicElementBase<K>
    > & IntrinsicElementBase<K>;

    type IntrinsicElementAttributeMap<K extends TagName> = {
        [A in Exclude<
            KeysMatching<HTMLElementTagNameMap[K], string>,
            `${"inner" | "outer"}${"HTML" | "Text"}` | `access${string}`
        >]: HTMLElementTagNameMap[K][A];
    }

    // Element attribute extensions
    type IntrinsicElementBase<K extends TagName> = 
        // Children attribute
        ElementChildrenAttribute
        // Event handlers
        & { [E in keyof HTMLElementEventMap as `on:${E}`]: (this: HTMLElementTagNameMap[K], event: HTMLElementEventMap[E]) => void; }
        // Object-based styles
        & { style: Partial<Omit<CSSStyleDeclaration, "length" | "parentRule">> }

    /** Component function type */
    interface Component<P extends Record<string, any> = {}> {
        (props: Properties<P>): Element;
    }
    
    /** HTML Factory processed children type */
    type HTMLAppendable = JSX.Element | DocumentFragment | string;

    /** Array of {@link JSX.HTMLAppendable} */
    type HTMLAppendableList = HTMLAppendable[];

    /** JSX element children type */
    type ChildType = HTMLAppendable | number | boolean | null | undefined;

    /**
     * Raw non-flat children array
     */
    type RawChildren = ChildType | Iterable<RawChildren>;

    /** Flattened children array type */
    type ChildArray = ChildType[];

    /** First argument of {@link JSX.Component} functions */
    type Properties<P extends Record<string, any> = {}> = P & {
        children: RawChildren;
    };

    /** HTML tag name type union */
    type TagName = keyof HTMLElementTagNameMap;
}

/** 
 * Utility type for extracting keys of a type from an object
 */
type KeysMatching<I extends object, T> = {
    [K in keyof I]: I[K] extends T ? K : never
}[keyof I];

declare const JSXRuntime: typeof import("./jsx-runtime").JSXRuntime;
