export default function SubscriptionCard({subscription, split}) {
    return (
        <div className={`w-1/${split} text-center px-6 py-4 rounded`}>
            <p className="semi font-rozhaOne text-primaryPink">{subscription.title}</p>
        </div>
    )
}