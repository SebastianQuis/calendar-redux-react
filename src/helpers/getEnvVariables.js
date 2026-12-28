

export const getEnvVariables = () => {

    // console.log(import.meta.env);
    // VITE_API_URL - .ENV

    return {
        ...import.meta.env
    }
}
