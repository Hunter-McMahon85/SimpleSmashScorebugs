import React from 'react'
import { Link } from "react-router-dom";
import NavBar from "../Components/landing/navbar";
import Foot from '../Components/landing/footer';
import '../css/Landing.css'

const Terms = () => {
    return (
        <>
            <div className="landcontain">
                <div className="title">
                    <h1>Terms of Service</h1>
                </div>
                <NavBar></NavBar>
                <div className='content'>
                    <div className="instructions">
                        <div className='InstructionContent'>
                            <p><i>Last updated: 12/14/2026</i></p>

                            <p>
                                These Terms of Service ("Terms") govern your use of Simple Smash Scorebugs
                                ("the site," "we," "our," or "us"), a free overlay tool for Super Smash Bros.
                                Ultimate streams. By using the site, you agree to these Terms and our
                                <Link to="/PrivacyPolicy"> Privacy Policy</Link>.
                            </p>

                            <h3>Use of the Service</h3>
                            <p>
                                You may use the site for lawful, personal, and tournament or community streaming
                                purposes. You must not use the site to violate any law or third-party terms,
                                interfere with the service, attempt unauthorized access, distribute malware,
                                or misrepresent the site or its features as an official product.
                            </p>

                            <h3>Browser Data and Start.gg Integration</h3>
                            <p>
                                Match information and preferences may be stored in your browser's local storage.
                                If you connect a start.gg account, you authorize the site to use your browser
                                to make API requests to start.gg on your behalf. You are responsible for your
                                account, access tokens, and any data you enter. Review our Privacy Policy for
                                details about handling and storage.
                            </p>

                            <h3>Third-Party Services and Intellectual Property</h3>
                            <p>
                                Start.gg, Super Smash Bros., Nintendo, and Open Broadcaster Software are
                                independent entities and are not affiliated with or endorsed by this site.
                                Their names and assets remain the property of their respective owners.
                            </p>
                            <p>
                                Simple Smash Scorebugs is not monetized. You may use the site and its
                                original interface for streaming; you may not copy or redistribute the
                                service's source or branding for commercial purposes except as permitted
                                by applicable law.
                            </p>

                            <h3>Availability and Changes</h3>
                            <p>
                                The service is provided as available and may change, be interrupted, or be
                                discontinued at any time. We may update these Terms or restrict or revoke
                                access when reasonably necessary to protect the site, users, or third parties.
                                Continued use after an update means you accept the revised Terms.
                            </p>

                            <h3>Disclaimer and Limitation of Liability</h3>
                            <p>
                                The site is provided "as is" and "as available," without warranties of any kind.
                                To the extent permitted by law, we are not liable for indirect, incidental,
                                special, or consequential damages, or for losses caused by service interruptions,
                                browser storage, third-party services, or data you enter.
                            </p>
                        </div>
                    </div>
                </div>
                <Foot></Foot>
            </div>
        </>
    )
}

export default Terms;
