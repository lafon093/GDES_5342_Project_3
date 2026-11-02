<script setup>

</script>

<template>
  <div class="container">

    <header>
      <img src="@/assets/HUMIS%20assests/historyHome.gif" alt="University of Utah History Department logo">
      <img src="@/assets/HUMIS%20assests/histHomepic.jpg" alt="shelf of books">
    </header>

    <section class="middle">
      <nav>
        <a href="#">Campus Directory</a>
        <a href="#">Department Calendar</a>
        <a href="contact-us.html">Contact Us</a>
        <a href="#">
          <img src="@/assets/HUMIS%20assests/u_small.gif" alt="U Logo">
        </a>
      </nav>

      <nav class="drop-down-menu">
        <label for="cars">
          <select name="cars" id="cars">
            <option value="">About Us</option>
            <option value="">Faculty &amp; Staff</option>
            <option value="">Undergraduate Students</option>
            <option value="">Graduate Students</option>
            <option value="">Courses &amp; Syllabi</option>
            <option value="">News &amp; Announcements</option>
            <option value="">Friends &amp; Alumni</option>
            <option value="">Contact Us</option>
          </select>
        </label>
      </nav>

      <div class="green-box">
        <aside class="left-side">
          <nav class="left-nav">
            <a href="about-us.html">About Us</a>
            <a href="faculty-staff-listing.html">Faculty &amp; Staff</a>
            <a href="#">Undergraduate Students</a>
            <a href="#">Graduate Students</a>
            <a href="courses-syllabi.html">Courses &amp; Syllabi</a>
            <a href="#">News &amp; Announcement</a>
            <a href="friends-alumni.html">Friends &amp; Alumni</a>
            <a href="contact-us.html">Contact Us</a>
          </nav>
        </aside>

        <main>
          <img src="@/assets/HUMIS%20assests/women_w_pottery.jpg" alt="women w pottery">

          <p>
            <span>The History of Women & Gender in Mexico:</span> Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Donec risus justo, condimentum nec suscipit ac, feugiat ac mi. Mauris facilisis augue et quam
            scelerisque, vel tincidunt dolor dapibus. Class aptent taciti sociosqu ad litora torquent per
            conubia nostra, per inceptos himenaeos. Praesent tristique libero ipsum. Fusce sed varius magna.
            Proin sagittis nec lorem eu accumsan. Aliquam vestibulum ipsum non enim sollicitudin, bibendum
            venenatis dui posuere.
          </p>

          <p>
            Interdum et malesuada fames ac ante ipsum primis in faucibus. Quisque egestas auctor erat, vel
            ultricies ex placerat in. Suspendisse potenti. Sed sit amet justo sit amet augue cursus venenatis.
            Vestibulum elementum quam ipsum, et egestas nibh cursus non. Morbi at augue velit. Vestibulum nec mi
            eget diam aliquam pretium. Nunc semper massa vitae commodo tristique. Donec luctus faucibus est
            mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos
            himenaeos. Nullam a porttitor nibh, sit amet accumsan nulla. Nunc vestibulum lacus et pharetra
            vehicula. Phasellus non dui vel ipsum blandit venenatis. Phasellus interdum venenatis metus non
            consequat.
          </p>

          <p>
            Curabitur eget urna id leo fringilla lobortis. Mauris feugiat ligula ut malesuada aliquet. Nunc
            vitae mollis mauris. Vivamus varius id ipsum ut porttitor. Cras volutpat blandit neque, eget
            pulvinar est ornare eu. Phasellus molestie convallis velit, eu cursus risus tristique. Curabitur
            pulvinar aliquet orci.
          </p>
        </main>

        <div style="clear: both;">
        </div>
      </div>

      <nav class="bottom">
        <a href="#">Disclaimer</a>
        <a href="#">Text Only</a>
        <a href="#">Webmaster</a>
      </nav>
    </section>

    <footer>
      380 SOUTH 1400 EAST | 211 C HALL | SALT LAKE CITY | UT | 84112 | PHONE 801.581.6121 | FAX 801.585.0580
    </footer>

  </div>
</template>

<style scoped>
div.container {
  min-width: 390px;
  max-width: 780px;
  margin: 0 auto;
  background-color: white;

  header {
    img {
      display: block;
      width: 100%;
    }
  }

  section.middle {
    min-height: 500px;
    padding: 5px 10px;
    background-image: url('@/assets/HUMIS assests/uofu_medallion_rt.gif');
    background-repeat: no-repeat;
    background-position: bottom right;

    > nav {
      text-align: center;
      font-size: 10px;
      text-transform: uppercase;

      a {
        color: black;
        border-right: 1px solid black;
        padding-right: 5px;
        margin-right: 5px;
        text-decoration: none;

        &:hover {
          text-decoration: underline;
        }

        img {
          vertical-align: middle;
        }

        &:last-of-type {
          border-right: none;
        }
      }

      &.drop-down-menu {
        margin-top: 5px;

        select {
          width: 100%;
        }
      }

      &.bottom {
        text-transform: lowercase;
      }
    }

    div.green-box {
      min-height: 400px;
      background-color: #D2D2BB;
      padding: 10px;
      margin: 10px 0 100px;
      border-radius: 10px;

      aside {
        &.left-side {
          display: none;
        }
      }

      main {
        background-color: white;
        padding: 10px;

        img {
          width: 100%;
        }

        p {
          font-size: 12px;

          span{
            font-weight: bold;
            font-size:105%;
          }
        }
      }
    }
  }

  footer {
    background-color: #77793E;
    text-align: center;
    color: white;
    font-size: 10px;
    padding: 10px 0;
  }

  /* Tablet & Up overrides */
  @media screen and (width >= 700px) {

    section.middle {
      > nav {
        text-align: right;

        &.drop-down-menu {
          display: none;
        }
      }

      div.green-box {
        padding: 20px 30px;

        aside {
          &.left-side {
            display: block;
            float: left;
            width: 30%;
          }

          nav {
            padding: 0 20px;
            a {
              display: block;
              color: #303137;
              font-size: 10px;
              padding: 10px 0 10px 15px;
              text-transform: uppercase;
              text-decoration: none;
              border-bottom: 2px solid var(--EDGreen);

              &:hover {
                background-color: var(--EDGreen);
                color: white;
              }
            }
          }
        }

        main {
          float: right;
          width: 60%;
        }
      }
    }
  }
}
</style>