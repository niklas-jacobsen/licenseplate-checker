import type { Metadata } from 'next'
import LegalPage from '@/components/legal-page'

export const metadata: Metadata = {
  title: 'Privacy policy | Licenseplate Checker',
  description: 'What Licenseplate Checker stores about you and why',
}

const contact = (
  <a href="mailto:info@objectobject.tech">info@objectobject.tech</a>
)

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy">
      <p>
        This policy explains what Licenseplate Checker stores about you and what
        we do with it.
      </p>
      <p>Last updated 24 December 2026</p>

      <h2>Who we are</h2>
      <p>
        Licenseplate Checker is an{' '}
        <a href="https://objectobject.tech">objectobject</a> project, run by
        Niklas Jacobsen. You can reach us at {contact}.
      </p>

      <h2>What we store</h2>
      <ul>
        <li>
          <strong>Your account:</strong> your email address, your password in
          hashed form, and when your account was created and last changed.
        </li>
        <li>
          <strong>Your profile, if you fill it in:</strong> your name and postal
          address. This is optional. We don't currently pass it to workflows or
          reservation sites.
        </li>
        <li>
          <strong>Your requests:</strong> the plates you want checked, their
          status, when they were last checked and the time of the daily run.
        </li>
        <li>
          <strong>Your workflows:</strong> their name, description, city and
          steps, including any text you type into a step.
        </li>
        <li>
          <strong>Runs:</strong> the result, time and duration of each run, and
          a log of its steps. The log can include the plate.
        </li>
      </ul>
      <p>We don't show ads or use analytics, and we don't sell your data.</p>

      <h2>Who can see it</h2>
      <p>
        If you publish a workflow, anyone can see its name, description and city
        and choose it for their own requests. We don't show them your name.
      </p>
      <p>
        If your request uses a workflow someone else published, that person can
        see that it ran, when, and with what result. They don't see the plate,
        the log or who you are.
      </p>
      <p>
        A run opens the city's reservation site from a server, not from your
        device, and enters whatever the workflow's steps say, usually the plate.
      </p>

      <h2>What is saved in your browser</h2>
      <p>
        We don't set cookies. When you log in, we save a sign-in token in your
        browser's local storage. It is valid for 30 days and is removed when you
        log out. If you fill in a request before logging in, we save the form
        there too, so you can continue after you log in.
      </p>

      <h2>Server logs and error reports</h2>
      <p>
        When you use the site, our hosts process your IP address and technical
        details such as the page requested and your browser. We also use your IP
        address to limit how many requests one connection can make. Our server
        logs record technical errors.
      </p>
      <p>
        If something fails on our server, an error report goes to Sentry so we
        can fix it. It contains the error message, the address of the request
        that failed and where in our code it happened. We have turned off
        sending your IP address, browser details, sign-in token and the content
        of your request. An error message can still quote a value you entered.
      </p>

      <h2>Services we use</h2>
      <ul>
        <li>
          <strong>Vercel</strong> hosts this website.
        </li>
        <li>
          <strong>Fly.io</strong> runs our API in Frankfurt.
        </li>
        <li>
          <strong>Supabase</strong> hosts our database in Frankfurt.
        </li>
        <li>
          <strong>Trigger.dev</strong> schedules and carries out the runs. It
          receives the workflow's steps and the plate.
        </li>
        <li>
          <strong>Sentry</strong> receives error reports in the United States.
        </li>
      </ul>
      <p>
        Some of these companies are based outside the European Union or may
        process data there.
      </p>

      <h2>How long we keep it, and deleting it</h2>
      <p>
        We keep your data for as long as you have an account. You can delete
        requests and workflows in the app at any time. Deleting either one also
        deletes its runs from our database.
      </p>
      <p>
        To delete your account and everything in it, write to {contact} from the
        address on your account. Deleted data can stay in our database backups
        until those backups expire.
      </p>

      <h2>Your rights</h2>
      <p>
        You have the right to ask for a copy of your data, to correct it, to
        delete it, to restrict or object to how we use it, and to receive it in
        a portable format. You can also complain to a data protection authority.
      </p>
      <p>
        Write to {contact} and we will answer. We process your data to provide
        the service you signed up for (Art. 6 (1) (b) GDPR), and to keep it
        secure and fix bugs, which is our legitimate interest (Art. 6 (1) (f)
        GDPR).
      </p>

      <h2>Changes</h2>
      <p>
        If we change this policy, we will update the date at the top of this
        page.
      </p>
    </LegalPage>
  )
}
