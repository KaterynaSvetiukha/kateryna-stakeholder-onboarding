import { teamMembers } from "./data";
import { TeamList } from "./TeamList";

export const TeamPage = () => {
    return (
        <div className="team-page">
            <h2>Наша команда</h2>
            <TeamList members={teamMembers}/>
        </div>
    );
}