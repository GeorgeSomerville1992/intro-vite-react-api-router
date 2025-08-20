import { createLazyFileRoute } from '@tanstack/react-router'
import { useMutation } from '@tanstack/react-query';
import postContact from '../api/postContact';

export const Route = createLazyFileRoute('/contact')({
  component: ContactRoute,
});
// example of unControlled form with react-query mutation
function ContactRoute () {
  const mutation = useMutation({
    mutationFn: function(e) {
      e.preventDefault();
      const formData = new FormData(e.target);
      return postContact (
        formData.get('name'),
        formData.get('email'),
        formData.get('message')
      )
    },
    onSuccess: () => {
      alert('Message sent successfully!');
    },
    onError: (error) => {
      alert(`Error sending message: ${error.message}`);
    }
  });
  return (
    <div className="contact">
      <h2>Contact</h2>
      {mutation.isSuccess ? (
        <h3> Submitted! </h3>
      ): (
        <form onSubmit={mutation.mutate}>
          <input type="text" name="name" id="name" required />
          <input type="email" name="email" id="email" required />
          <textarea name="message" id="message" required></textarea>
          <button>Send</button>
        </form>
      )}
    </div>
  );
}