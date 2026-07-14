const eventResources = [
    {
        eventName: "Astronomy",
        resourceDescription: "Stellar Revolution, Astrophysics"
    },

    {
        eventName: "Chemistry Lab",
        resourceDescription: "Kinetics, Stoichiometry, Gas Laws"
    }
]

export default function resources(){
    return(
        <main>
            <h1>Resources for each event:</h1>
            
            {eventResources.map((resource) => (
                <div key={resource.eventName}>
                    <h2>{resource.eventName}</h2>
                    <p>{resource.resourceDescription}</p>
                </div>

            ))}
        </main>
    )
}