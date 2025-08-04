export const changeCase = ( value: string, caseType: "upper" | "lower" | "title" | "capitalize" | "sentence" | "camel" | "kebab" | "snake" | "pascal" | "split" ) => {
    return caseType === "upper"
        ? value.toUpperCase()
        : caseType === "lower"
            ? value.toLowerCase()
            : caseType === "title"
                ? value.charAt( 0 ).toUpperCase() + value.slice( 1 )
                : caseType === "capitalize"
                    ? value.charAt( 0 ).toUpperCase() + value.slice( 1 ).toLowerCase()
                    : caseType === "sentence"
                        ? value.charAt( 0 ).toUpperCase() + value.slice( 1 ).toLowerCase()
                        : caseType === "camel"
                            ? value.replace( /(?:^|_)(\w)/g, ( _, char ) => char.toUpperCase() )
                            : caseType === "kebab"
                                ? value.replace( /([A-Z])/g, "-$1" ).toLowerCase()
                                : caseType === "snake"
                                    ? value.replace( /([A-Z])/g, "_$1" ).toLowerCase()
                                    : caseType === "pascal"
                                        ? value.replace( /(?:^|_)(\w)/g, ( _, char ) => char.toUpperCase() )
                                        : caseType === "split"
                                            ? value?.replace( /([A-Z])/g, ' $1' ).toUpperCase()
                                            : value;
};
