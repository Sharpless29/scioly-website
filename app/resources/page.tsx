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

            <a href="https://drive.google.com/drive/folders/1EEJYUWYztgbCLGM-faBAuvQ3CR3PVdfA" target="_blank">
               <button>View Notes for Astronomy</button>
            </a>
        </main>
    )
}