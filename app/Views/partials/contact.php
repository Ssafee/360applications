      <section class="section wrap" id="contact">
        <div class="contact">
          <div>
            <p class="kicker">Contact us</p>
            <h2>Let’s bring your idea full circle</h2>
            <p class="lead">Share what you want to build, who will use it and when you need it. We will reply by email.</p>
            <p>Prefer email? <a href="mailto:hello@360applications.com">hello@360applications.com</a></p>
            <p class="fine">We use these details only to respond to your enquiry.</p>
          </div>
          <form id="contact-form" action="<?= site_url('contact') ?>#contact" method="post">
            <?= csrf_field() ?>
            <label>Full name *<input name="name" required maxlength="80" autocomplete="name"></label>
            <label>Work email *<input name="email" type="email" required maxlength="254" autocomplete="email"></label>
            <label>Phone<input name="phone" type="tel" maxlength="30" autocomplete="tel"></label>
            <label>Company<input name="company" maxlength="100" autocomplete="organization"></label>
            <label class="full">I am interested in *
              <select name="interest" required>
                <option value="">Choose one</option>
<?php foreach ($interests as $interest): ?>
                <option><?= esc($interest) ?></option>
<?php endforeach ?>
              </select>
            </label>
            <label class="full">Project details *<textarea name="message" required maxlength="2000" rows="5"></textarea></label>
            <input class="hp" type="text" name="website_url" tabindex="-1" autocomplete="off" aria-hidden="true">
            <button class="btn btn-solid full" type="submit">Send enquiry</button>
            <p class="form-status full" role="status" aria-live="polite"></p>
          </form>
        </div>
      </section>
