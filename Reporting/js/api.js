
export const fetchApi = async (endPoint)=> {
    try {
        const fetchedData = await fetch(`http://localhost:8000/api/report/${endPoint}`)
        const data = await fetchedData.json()
        return data.data
    } catch (error) {
        console.log(error)
    }
}

