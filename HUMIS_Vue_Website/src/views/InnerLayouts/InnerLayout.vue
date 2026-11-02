<script setup>

</script>

<template>

  <div class="container">

    <header>
      <a href="index.html">
        <img src="@/assets/HUMIS%20assests/historyHome.gif" alt="University of Utah History Department logo">
        <img src="@/assets/HUMIS%20assests/histBooks01.jpg" alt="books on a table">
      </a>
    </header>

    <section class="middle">
      <div class="left-side">
        <nav class="left-nav">
          <a href="about-us.html" class="active">About Us</a>
          <a href="faculty-staff-listing.html">Faculty &amp; Staff</a>
          <a href="#">Undergraduate Students</a>
          <a href="#">Graduate Students</a>
          <a href="courses-syllabi.html">Courses &amp; Syllabi</a>
          <a href="#">News &amp; Announcement</a>
          <a href="friends-alumni.html">Friends &amp; Alumni</a>
          <a href="contact-us.html">Contact Us</a>
        </nav>

        <div class="login-links">
          <img src="@/assets/HUMIS%20assests/login-cis.gif" alt="login cis">
          <img src="@/assets/HUMIS%20assests/login-humis.gif" alt="login humis">
        </div>
      </div>

      <section class="inner">
        <nav>
          <a href="#">Campus Directory</a>
          <a href="#">Department Calendar</a>
          <a href="contact-us.html">Contact Us</a>
          <a href="#">
            <img src="@/assets/HUMIS%20assests/u_small.gif" alt="U Logo">
          </a>
        </nav>

        <nav class="drop-down-menu">
          Navigate to:

          <label for="major-navigation">
            <select name="major-navigation" id="major-navigation">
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

        <main>
          <slot></slot>
        </main>

        <nav class="bottom">
          <a href="#">Disclaimer</a>
          <a href="#">Text Only</a>
          <a href="#">Webmaster</a>
        </nav>
      </section>
    </section>

    <footer>
      380 SOUTH 1400 EAST | 211 C HALL | SALT LAKE CITY | UT | 84112 | PHONE 801.581.6121 | FAX 801.585.0580
    </footer>

  </div>
</template>

<style scoped>
div.container {
  display: flex;
  flex-direction: column;
  min-height: 70vh;
  justify-content: space-between;
  background-color: white;
  max-width: 780px;


  header {
    img {
      display: block;
      width: 100%;
    }
  }

  section.middle {
    height: 100%;

    div.left-side {
      display: none;
    }

    section.inner {
      display: flex;
      flex-direction: column;
      justify-content: space-between;

      nav.drop-down-menu {
        gap: 15px;
        background-color: var(--light-grey);
        padding: 20px 10px;

        label {
          select {
            width: 100%;
          }
        }
      }

      > nav {
        display: flex;
        justify-content: center;
        font-size: 10px;
        text-transform: uppercase;
        margin-top: 5px;
        align-items: center;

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

          &.active {
            text-decoration: underline;
          }
        }

        &.bottom {
          text-transform: lowercase;
          margin-bottom: 5px;
        }

        &.middle, &.contact {
          a {
            color: red;
            border-right: 1px solid red;
            &:last-of-type {
              border-right: none;
            }
          }
        }

      }

      hr{
        display: none;
      }

      main {
        .active{
          font-weight:bold;
        }

        .pull{
          float:right;
        }

        div.sections {
          height: 100%;

          div.main-left {
            display: none;
          }

          div.main-right {

            ul.header li{
              color:red;
            }

            ul.text li {
              font-size: 12px;
            }

            ul.text li:first-child {
              font-style: italic;
            }

            ul.courses{
              li {
                font-size: 14px;
                font-weight: bold;

                &:nth-child(2) {
                  font-size: 13px;
                }

                &:nth-child(3) {
                  font-size: 12px;
                }

                &:nth-child(4) {
                  font-size: 11px;
                }
              }

            }

          }
        }

        h1 {
          color: red;
          text-transform: uppercase;
          font-size: 20px;
        }

        h2 {
          color: red;
          font-weight: bold;
          text-transform: uppercase;
          font-size:18px;
        }

        h3{
          color:red;
          font-size:15px
        }

        h4 {
          font-weight: bold;
          font-size: 16px;
          margin: 20px 0 0 0;
        }

        h5{
          color:red;
        }


        ul {
          list-style-type: none;
          margin: 0;
          padding: 0;
        }

        img {
          max-width: 200px;
        }

        p {
          font-size: 12px;

          &.more{
            color:red;
          }

          span{
            font-weight: bold;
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

  @media screen and (width >= 700px) {
    section.middle {
      display: flex;

      div.left-side {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        width: 30%;
        border-right: 2px solid var(--light-green);
        background-color: var(--light-grey);
        padding-bottom: 20px;

        nav.left-nav {
          margin: 20px 20px 0;

          a {
            display: block;
            color: #303137;
            font-size: 10px;
            padding: 10px 0 10px 15px;
            text-transform: uppercase;
            text-decoration: none;
            border-bottom: 1px solid var(--EDGreen);

            &:hover {
              background-color: var(--EDGreen);
              color: white;
            }

            &.active {
              font-weight: bold;
            }
          }
        }

        div.login-links {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
        }
      }

      section.inner {
        width: 70%;

        nav {
          justify-content: flex-end;

          &.drop-down-menu {
            display: none;
          }

          &.middle {
            display: none;
          }

          &.contact{
            justify-content: left;
            padding: 5px 10px 0 20px;
          }
        }

        hr{
          display:block;
          margin-bottom: 0;
          border: 0;
          border-top: 3px solid black;
          width: 92%;
          align-self: center;
        }


        main {
          padding: 20px;
          padding-top:5px;
          min-height: 500px;

          .pull{
            display: inline-block;

            &.right{
              float: right;
            }
          }

          div.sections {
            display: flex;

            div.main-left {
              display: flex;
              flex-direction: column;
              width: 35%;
              border-right: 2px dashed grey;
              padding-right: 10px;

              ul{
                li{
                  font-size: 12px;
                }
              }

              div.sidebar{
                display: flex;
                flex-direction: column;
                justify-content: space-between;
                height: 100%;


                div.bottom-staff{

                  ul {
                    padding-bottom: 10px;

                    &:last-of-type {
                      padding-bottom: 0px;
                    }
                  }

                  ul li:first-of-type {
                    font-weight:bold;
                  }
                  ul li:nth-of-type(2), ul:nth-of-type(3) li:nth-of-type(3)  {
                    font-weight: bold;
                    font-style: italic;
                  }
                }
              }

            }

            div.main-right {
              padding-left: 20px;
              flex-direction: column;
              width: 70%;

            }
          }
        }
      }
    }
  }
}

</style>