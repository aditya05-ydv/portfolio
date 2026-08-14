import Section from "../components/section";

export default function ContactSection() {
    return (
        <Section title="Contact">
            <table className="table-auto mr-auto">
                <tbody>
                    <tr>
                        <td className="pr-4 py-2">Email:</td>
                        <td className="py-2 text-gray-500">adityaayadav919@gmail.com</td>
                    </tr>
                    <tr>
                        <td className="pr-4 py-2">Phone:</td>
                        <td className="py-2 text-gray-500">9398672820</td>
                    </tr>
                    <tr>
                        <td className="pr-4 py-2">LinkedIn:</td>
                        <td className="py-2 text-gray-500">
                            <a 
                                href="https://www.linkedin.com/in/adityayadav25" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="hover:text-gray-800 hover:underline"
                            >
                                linkedin.com/in/adityayadav25
                            </a>
                        </td>
                    </tr>
                </tbody>
            </table>
        </Section>
    );
}